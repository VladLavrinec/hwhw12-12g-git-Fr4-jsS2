class CountdownTimer {
    constructor({ selector, targetDate }) {
        // зберігаємо дату до якої рахуємо
        this.targetDate = targetDate;

        // знаходимо таймер
        this.timerRef = document.querySelector(selector);

        // посилання 
        this.refs = {
            days: this.timerRef.querySelector('[data-value="days"]'),
            hours: this.timerRef.querySelector('[data-value="hours"]'),
            mins: this.timerRef.querySelector('[data-value="mins"]'),
            secs: this.timerRef.querySelector('[data-value="secs"]'),
        };

        // запускаємо таймер
        this.start();
    }

    // === метод запускає відлік === \\
    start() {
        this.intervalId = setInterval(() => {
            // поточний час у мілісекундах
            const currentTime = Date.now();

            const time = this.targetDate - currentTime;

            // якщо час вийшов — зупиняємо таймер
            if (time <= 0) {
                clearInterval(this.intervalId);
                this.updateClock(0, 0, 0, 0);
                return;
            }

            // дні
            const days = Math.floor(time / (1000 * 60 * 60 * 24));

            // години
            const hours = Math.floor(
                (time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
            );

            // хвилини
            const mins = Math.floor(
                (time % (1000 * 60 * 60)) / (1000 * 60)
            );

            // секунди
            const secs = Math.floor(
                (time % (1000 * 60)) / 1000
            );

            // оновлюємо значення
            this.updateClock(days, hours, mins, secs);
        }, 1000);
    }

    // === метод, який оновлює цифри на сторінці === \\
    updateClock(days, hours, mins, secs) {
        this.refs.days.textContent = days;
        this.refs.hours.textContent = this.pad(hours);
        this.refs.mins.textContent = this.pad(mins);
        this.refs.secs.textContent = this.pad(secs);
    }

    // === допоміжний метод === \\
    pad(value) {
        return String(value).padStart(2, '0');
    }
}

new CountdownTimer({
    selector: '#timer-1',
    targetDate: new Date('Jul 17, 2026'),
});