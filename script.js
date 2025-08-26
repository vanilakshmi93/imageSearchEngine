// const accessKey = "EWbRNwQNE1VBObyFR84DDb44MIxzcbyCJV7ycI9Sd_4";
// const searchForm = document.getElementById("search-form");
// const searchBox = document.getElementById("search-box");
// const searchResult = document.getElementById("search-result");
// const showMoreBtn = document.getElementById("show-more-btn");
// let keyword = "";
// let page = 1;
// async function searchImages() {
//   keyword = searchBox.value;
//   const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;
//   const response = await fetch(url);
//   const data = await response.json();
//   if(page==1){
//     searchResult.innerHTML="";
//   }
//   const results=data.results;
//   results.map((result)=>{
//     const image=document.createElement("img");
//     image.src=result.urls.small;
//     const imageLink =document.createElement("a");
//     imageLink.href=result.links.html;
//     imageLink.target="_blank";
//     imageLink.appendChild(image);
//     searchResult.appendChild(imageLink);
//   })
//   showMoreBtn.style.display="block";
// }


// searchForm.addEventListener("submit", async (e) => {
//   e.preventDefault();
//   page = 1;
//   await searchImages();
// });
// showMoreBtn.addEventListener("click",()=>{
//     page++;
//     searchImages();


// })
const accessKey = "EWbRNwQNE1VBObyFR84DDb44MIxzcbyCJV7ycI9Sd_4";

const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const showMoreBtn = document.getElementById("show-more-btn");

const imageUpload = document.getElementById("image-upload");
const searchImageBtn = document.querySelector(".search-image-btn");

let keyword = "";
let page = 1;

// 🔹 Text Search (Unsplash API)
async function searchImages() {
  keyword = searchBox.value.trim();
  if (!keyword) {
    alert("Please enter a search term");
    return;
  }

  const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;
  const response = await fetch(url);
  const data = await response.json();

  if (page === 1) {
    searchResult.innerHTML = "";
  }

  const results = data.results;
  results.forEach((result) => {
    const image = document.createElement("img");
    image.src = result.urls.small;

    const imageLink = document.createElement("a");
    imageLink.href = result.links.html;
    imageLink.target = "_blank";

    imageLink.appendChild(image);
    searchResult.appendChild(imageLink);
  });

  if (results.length > 0) {
    showMoreBtn.style.display = "block";
  } else {
    showMoreBtn.style.display = "none";
    if (page === 1) {
      searchResult.innerHTML = "<p>No results found.</p>";
    }
  }
}

// 🔹 Image Upload (Demo Preview)
searchImageBtn.addEventListener("click", () => {
  const file = imageUpload.files[0];

  if (!file) {
    alert("Please upload an image first.");
    return;
  }

  // Clear previous results
  searchResult.innerHTML = "";

  // Preview uploaded image
  const reader = new FileReader();
  reader.onload = function (e) {
    const uploadedImg = document.createElement("img");
    uploadedImg.src = e.target.result;
    uploadedImg.style.maxWidth = "300px";
    uploadedImg.style.borderRadius = "10px";
    searchResult.appendChild(uploadedImg);

    // 🔹 Here you can integrate a real reverse image API
    console.log("Image ready to send to API:", file.name);
  };
  reader.readAsDataURL(file);

  // Hide "Show More" since it's not supported for uploads
  showMoreBtn.style.display = "none";
});

// 🔹 Events for text search
searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  page = 1;
  await searchImages();
});

showMoreBtn.addEventListener("click", () => {
  page++;
  searchImages();
});
