import { getData } from "./api.js";
import { renderGallery } from "./gallery.js";

const url = "https://api.example.com/data";

getData(url).then(data => {
    renderGallery(data);
});