// =========================================================================
// UTILITY FUNCTION
// =========================================================================
const jeda = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// =========================================================================
// STEP 1: Synchronous Execution
// =========================================================================
function jalankanStep1() {
  console.log("=== Step 1: Synchronous ===");
  console.log("A");
  console.log("B");
  console.log("C");
  // Ekspektasi Output: A -> B -> C
  // Penjelasan Singkat: JavaScript mengeksekusi kode sinkronus secara berurutan dari atas ke bawah.
}

// =========================================================================
// STEP 2: Introduction to setTimeout (Macrotask)
// =========================================================================
function jalankanStep2() {
  console.log("\n=== Step 2: setTimeout (Macrotask) ===");
  console.log("Start");
  setTimeout(() => {
    console.log("Timeout");
  }, 0);
  console.log("End");
  // Ekspektasi Output: Start -> End -> Timeout
  // Penjelasan Singkat: Macrotask (setTimeout) mengantre di belakang layar dan baru dieksekusi setelah kode sinkronus utama selesai.
}

// =========================================================================
// STEP 3: Introduction to Promises (Microtask)
// =========================================================================
function jalankanStep3() {
  console.log("\n=== Step 3: Promises (Microtask) ===");
  console.log("Start");
  Promise.resolve().then(() => {
    console.log("Promise");
  });
  console.log("End");
  // Ekspektasi Output: Start -> End -> Promise
  // Penjelasan Singkat: Microtask (Promise) mengantre di belakang layar dan dieksekusi tepat setelah Call Stack sinkronus kosong.
}

// =========================================================================
// STEP 4: Microtask vs Macrotask Comparison
// =========================================================================
function jalankanStep4() {
  console.log("\n=== Step 4: Microtask vs Macrotask ===");
  console.log("Start");
  setTimeout(() => {
    console.log("Timeout");
  }, 0);
  Promise.resolve().then(() => {
    console.log("Promise");
  });
  console.log("End");
  // Ekspektasi Output: Start -> End -> Promise -> Timeout
  // Penjelasan Singkat: Event Loop selalu memprioritaskan antrean Microtask (Promise) untuk diselesaikan sebelum mengambil antrean Macrotask (setTimeout).
}

// =========================================================================
// STEP 5: Async/Await Flow
// =========================================================================
function jalankanStep5() {
  console.log("\n=== Step 5: Async/Await Flow ===");
  async function test() {
    console.log("1");
    await Promise.resolve();
    console.log("2");
  }
  console.log("3");
  test(); // Sesuai instruksi asli lab (tanpa await)
  console.log("4");
  // Ekspektasi Output: 3 -> 1 -> 4 -> 2
  // Penjelasan Singkat: Kata kunci 'await' di dalam fungsi menunda sisa kode di dalam fungsi tersebut (angka 2) ke antrean Microtask, sehingga kode sinkronus luar (angka 4) jalan duluan.
}

// =========================================================================
// STEP 6: Advanced Flow Challenge
// =========================================================================
function jalankanStep6() {
  console.log("\n=== Step 6: Advanced Challenge ===");
  console.log("A");
  setTimeout(() => {
    console.log("B");
  }, 0);
  Promise.resolve().then(() => {
    console.log("C");
  });
  console.log("D");
  // Ekspektasi Output: A -> D -> C -> B
  // Penjelasan Singkat: Urutan prioritas eksekusi mutlak Event Loop: Sinkronus Utama -> Antrean Microtask -> Antrean Macrotask.
}

// =========================================================================
// MAIN RUNNER
// =========================================================================
async function main() {
  jalankanStep1();
  await jeda(10);
  jalankanStep2();
  await jeda(10);
  jalankanStep3();
  await jeda(10);
  jalankanStep4();
  await jeda(10);
  jalankanStep5();
  await jeda(10); // Menunggu 10ms di sini agar angka "2" tercetak sebelum Step 6 dimulai
  jalankanStep6();
}

main();
