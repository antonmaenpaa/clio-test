import "./style.css";
import { fetchData } from "./api/api.ts";
import type { Person, Result } from "./types.ts";
import "./components/sw-card";
import "./components/search-bar.ts";

const app = document.querySelector<HTMLDivElement>("#app")!;

const loading = document.createElement("div");
loading.classList.add("loading");

const init = async () => {
  try {
    app.appendChild(loading);
    const data: Result = await fetchData();
    await new Promise(resolve => setTimeout(resolve, 1500)); // teest loading state

    loading.remove();

    setupUI(data);
  } catch (error) {
    console.error(error);
    loading.remove();
    app.appendChild(loading);
  }
}


const setupUI = (data: Result) => {
  const searchbar = document.createElement("search-bar") as any;
  searchbar.value = "";
  const container = document.createElement("div");
  container.classList.add("sw-flex");


  searchbar.addEventListener("input", (event: Event) => {
    const value = (event.target as HTMLInputElement).value;
    const filteredData = data.results.filter((item: Person) => item.name.toLowerCase().includes(value.toLowerCase()));
    container.innerHTML = "";
    filteredData.forEach((item: Person) => {
      const card = document.createElement("sw-card") as any;
      card.person = item;
      container.appendChild(card);
    });
  });

  app.appendChild(searchbar);
  app.appendChild(container);
}


init();
