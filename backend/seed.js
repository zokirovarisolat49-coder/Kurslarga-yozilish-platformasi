const db = require("./db");

const courses = [
  { title: "Node.js va Express Backend", instructor: "Alisher Karimov", capacity: 20, enrolled_count: 0 },
  { title: "HTML, CSS va JavaScript Asoslari", instructor: "Madina Rustamova", capacity: 15, enrolled_count: 0 },
  { title: "SQL va Ma'lumotlar Bazasi", instructor: "Jasur Tursunov", capacity: 2, enrolled_count: 0 },
];

db.serialize(() => {
  db.get("SELECT COUNT(*) AS count FROM courses", (err, row) => {
    if (err) {
      console.error("Tekshirishda xato:", err.message);
      return;
    }

    if (row.count > 0) {
      console.log("Kurslar bazada allaqachon mavjud.");
      db.close();
      return;
    }

    const stmt = db.prepare(
      "INSERT INTO courses (title, instructor, capacity, enrolled_count) VALUES (?, ?, ?, ?)"
    );

    for (const c of courses) {
      stmt.run(c.title, c.instructor, c.capacity, c.enrolled_count);
    }

    stmt.finalize((finalizeErr) => {
      if (finalizeErr) {
        console.error("Seed xatosi:", finalizeErr.message);
      } else {
        console.log("Test kurslar muvaffaqiyatli qo'shildi!");
      }
      db.close();
    });
  });
});