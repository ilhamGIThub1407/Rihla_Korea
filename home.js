document.addEventListener("DOMContentLoaded", () => {

  const seoulClock = document.getElementById("seoul-live-clock");
  if (seoulClock) {
    const seoulClockFormatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Seoul",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    });

    const updateSeoulClock = () => {
      const now = new Date();
      seoulClock.textContent = seoulClockFormatter.format(now);
      seoulClock.dateTime = now.toISOString();
    };

    updateSeoulClock();
    window.setInterval(updateSeoulClock, 1000);
  }

  const prayerItems = document.querySelectorAll(".prayer-item");

  // DEMO DATA
  // Ganti dengan data API jadwal salat aktual nantinya.
  const prayerSchedule = [
    { name: "Fajr", time: "04:45" },
    { name: "Dhuhr", time: "12:15" },
    { name: "Asr", time: "15:30" },
    { name: "Maghrib", time: "17:45" },
    { name: "Isha", time: "19:05" }
  ];

  // Ambil waktu lokal Seoul
  const seoulTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Seoul",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(new Date());

  const [currentHour, currentMinute] = seoulTime.split(":").map(Number);

  const currentMinutes = currentHour * 60 + currentMinute;

  // Cari waktu salat berikutnya
  let nextPrayer = prayerSchedule.find(prayer => {
    const [hour, minute] = prayer.time.split(":").map(Number);
    const prayerMinutes = hour * 60 + minute;

    return prayerMinutes > currentMinutes;
  });

  // Jika seluruh jadwal hari ini sudah lewat
  // maka Fajr menjadi salat berikutnya.
  if (!nextPrayer) {
    nextPrayer = prayerSchedule[0];
  }

  // Highlight card berikutnya
  prayerItems.forEach(item => {

    const prayerName = item.dataset.prayer;

    if (prayerName === nextPrayer.name) {
      item.classList.add("next-prayer");
      item.setAttribute("aria-label", `${prayerName}, next prayer`);
    }

  });

});