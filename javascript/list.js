console.log("List Surat Loaded");

// Options untuk fetch
var requestOptions = {
  method: "GET",
  redirect: "follow",
};

// Panggil API
fetch(
  "https://quran.ppqita.my.id/api/quran?listSurah=true&token=TADABBUR_EMAILKU",
  requestOptions
)
  .then((response) => response.json())
  .then((result) => {
    const root = document.getElementById("root");

    result.data.forEach((data) => {
      const item = document.createElement("div");
      item.setAttribute("style", "padding:10px; background:#f1f1f1; margin:5px;");

      // Buat link ke detail surat
      const link = document.createElement("a");
      link.textContent = `${data.nomor} — ${data.nama_latin}`;
      link.href = `detail.html?id=${data.nomor}`;

      item.appendChild(link);
      root.appendChild(item);
    });
  })
  .catch((error) => console.log("error", error));
