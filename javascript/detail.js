console.log("Detail Surat Loaded");

// Ambil parameter 'id' dari URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Tampilkan ID surat
document.getElementById("info").textContent = `Surat nomor: ${id}`;

var requestOptions = {
  method: "GET",
  redirect: "follow",
};

// Fetch isi surat sesuai ID
fetch(
  `https://quran.ppqita.my.id/api/quran?surat=1&pageSize=25&pageNumber=1&token=TADABBUR_EMAILKU&audio=true&perkata=true`,
  requestOptions
)
  .then((response) => response.json())
  .then((result) => {
    const root = document.getElementById("ayahList");
    console.log(result)

    result.data.forEach((data) => {
      const item = document.createElement("div");
      item.setAttribute(
        "style",
        "padding:10px; margin:6px; background:#d0ffe0; border-radius:5px;"
      );

      item.innerHTML = `
        <b>Ayat ${data.ayat.arab}</b><br>
        <p style="font-size:22px;">${data.ayat.translation}</p>
      
      `;

      root.appendChild(item);
    });
  })
  .catch((error) => console.log("error", error));
