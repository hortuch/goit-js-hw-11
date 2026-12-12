import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.min.css";

const gallery = document.querySelector(".gallery");
const loader = document.querySelector(".loader");

const lightbox = GLightbox({
  selector: ".gallery-link",
  loop: true,
});

export function createGallery(images) {
  const markup = images
    .map(({ webformatURL, largeImageURL, tags, likes, views, comments, downloads }) => `
      <li class="gallery-item">
        <a class="gallery-link" href="${largeImageURL}" data-description="${tags}">
          <img
            class="gallery-image"
            src="${webformatURL}"
            alt="${tags}"
          />
          <div class="gallery-info">
            <p>❤️ ${likes} 👁 ${views} 💬 ${comments} ⬇ ${downloads}</p>
          </div>
        </a>
      </li>
    `)
    .join("");

  gallery.innerHTML = markup;
  lightbox.reload();
}

export function clearGallery() {
  gallery.innerHTML = "";
}

export function showLoader() {
  loader.classList.remove("is-hidden");
}

export function hideLoader() {
  loader.classList.add("is-hidden");
}