(() => {
    const season = 2027;
    const section = document.querySelector('#salidas');
    const eu = document.documentElement.lang === 'eu';
    const dateLabel = section.querySelector('#ride-date');
    const details = section.querySelector('details');
    const metrics = section.querySelector('dl');
    const sheet = new URL(section.querySelector('a').href);
    const gid = new URLSearchParams(sheet.hash.slice(1)).get('gid');
    const endpoint = new URL(`gviz/tq?tqx=out:csv&gid=${gid}&range=A1:F&headers=0`, sheet);
    const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    const madrid = new Intl.DateTimeFormat('es-ES', {
        timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    });
    // Some browsers fall back to English for eu-ES.
    function formatDate(start) {
        const date = new Date(start);
        if (!eu) return date.toLocaleDateString('es-ES', {
            timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric'
        });
        const weekdays = ['igandea', 'astelehena', 'asteartea', 'asteazkena', 'osteguna', 'ostirala', 'larunbata'];
        const names = ['urtarrilak', 'otsailak', 'martxoak', 'apirilak', 'maiatzak', 'ekainak',
            'uztailak', 'abuztuak', 'irailak', 'urriak', 'azaroak', 'abenduak'];
        return `${weekdays[date.getUTCDay()]}, ${names[date.getUTCMonth()]} ${date.getUTCDate()}`;
    }

    // Compare wall-clock values in Basauri, regardless of the visitor's time zone.
    function nowInBasauri() {
        const parts = Object.fromEntries(madrid.formatToParts().map(p => [p.type, p.value]));
        return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
    }

    function parseCalendar(csv) {
        const rides = [];
        let date;
        for (const row of csv.split(/\r?\n/)) {
            // The Sheets CSV export quotes every cell, including empty cells.
            const fields = Array.from(row.matchAll(/"((?:[^"]|"")*)"/g),
                match => match[1].replaceAll('""', '"').trim());
            const [number, day, time, km, ascent, route] = fields;
            // Alternative rides can share the previous row's date.
            if (day || number || !time) date = day?.toLowerCase().match(/^(\d{1,2})-([a-z]{3})[a-z]*$/);
            if (!date || !/^([01]?\d|2[0-3]):[0-5]\d$/.test(time) || !route
                || !/^\d+$/.test(km) || !/^\d+$/.test(ascent)) continue;

            const month = months.indexOf(date[2]);
            const [hour, minute] = time.split(':');
            const start = Date.UTC(season, month, date[1], hour, minute);
            if (new Date(start).getUTCMonth() !== month) continue;
            rides.push({ start, time: time.padStart(5, '0'), km, ascent, route });
        }
        return rides.sort((a, b) => a.start - b.start);
    }

    let calendar = [];
    let displayed;
    function showNext() {
        const now = nowInBasauri();
        const ride = calendar.find(item => item.start >= now);
        if (!ride && !calendar.length) {
            dateLabel.textContent = eu ? 'Ikusi datak egutegian' : 'Consulta las fechas en la hoja';
        } else if (!ride) {
            dateLabel.textContent = eu ? 'Denboraldia amaitu da' : 'Temporada finalizada';
        }
        metrics.hidden = details.hidden = !ride;
        if (ride === displayed) return;
        if (ride?.start !== displayed?.start) details.open = false;
        displayed = ride;
        if (!ride) return;

        dateLabel.textContent = formatDate(ride.start);
        section.querySelector('#ride-time').textContent = ride.time;
        section.querySelector('#ride-km').textContent = ride.km + ' km';
        section.querySelector('#ride-ascent').textContent = '+' + ride.ascent + ' m';
        const itinerary = section.querySelector('#itinerary');
        itinerary.replaceChildren();
        // Captured stops occupy the odd positions, in route order.
        const parts = ride.route.split(/\*\*([^*]+)\*\*/);
        const stops = [];
        for (const [index, part] of parts.entries()) {
            const isStop = index % 2 === 1;
            if (isStop && part.trim()) stops.push(part.trim().toUpperCase());
            const node = document.createElement(isStop ? 'strong' : 'span');
            node.textContent = part.replace(/\s*-\s*/g, ' – ');
            itinerary.append(node);
        }
        section.querySelector('#ride-stop').textContent = stops.length ? ' · ' + stops.join(' · ') : '';
    }

    let lastFetch = 0;
    async function refresh() {
        if (document.hidden) return;
        if (Date.now() - lastFetch < 15 * 60 * 1000) return showNext();
        lastFetch = Date.now();
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 9000);
        try {
            const response = await fetch(endpoint, { signal: controller.signal, credentials: 'omit' });
            if (!response.ok) throw new Error('Calendar unavailable');
            calendar = parseCalendar(await response.text());
        } catch {
            calendar = [];
        } finally {
            clearTimeout(timeout);
        }
        if (!calendar.length) lastFetch = 0;
        showNext();
    }

    refresh();
    setInterval(refresh, 60000);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('online', refresh);
})();
