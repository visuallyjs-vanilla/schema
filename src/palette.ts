import {Palette, Surface, PALETTE_MODE_TAP, type BrowserElement} from "@visuallyjs/browser-ui";
import { TABLE } from "./constants";

export function configurePalette(container: HTMLElement, surface: Surface) {
    const palette = new Palette(surface, {
        source:container,
        mode: PALETTE_MODE_TAP,
        selectAfterAdd: true,
        dataGenerator: (el: BrowserElement) => {
            const type = el.getAttribute("data-vjs-type"),
                base: any = {
                    name: el.getAttribute("data-vjs-type"),
                    type
                };

            if (type === TABLE) {
                base.columns = []
            } else {
                base.query = ''
            }

            return base
        }
    });

    // Create palette items
    const tableItem = document.createElement("div");
    tableItem.className = "vjs-schema-palette-item";
    tableItem.setAttribute("data-vjs-type", "table");
    tableItem.innerText = "Add Table";
    container.appendChild(tableItem);

    const viewItem = document.createElement("div");
    viewItem.className = "vjs-schema-palette-item";
    viewItem.setAttribute("data-vjs-type", "view");
    viewItem.innerText = "Add View";
    container.appendChild(viewItem);

    return palette;
}
