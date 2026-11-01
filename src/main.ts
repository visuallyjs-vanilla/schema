import './schema.css'
import "@visuallyjs/browser-ui/css/visuallyjs.css";

import renderOptions from "./render-options";
import {createSurface, MiniviewPlugin, ControlsComponent} from "@visuallyjs/browser-ui"
import modelOptions from "./model-options";
import {configurePalette} from "./palette";
import {SchemaInspector} from "./inspector";

const app = document.querySelector<HTMLDivElement>('.vjs-schema-builder')!
const canvas = app.querySelector<HTMLDivElement>('.vjs-schema-builder-canvas')!
const paletteContainer = app.querySelector<HTMLDivElement>('.vjs-schema-palette')!
const inspectorContainer = app.querySelector<HTMLDivElement>('.vjs-schema-inspector-container')!
const miniviewContainer = app.querySelector<HTMLDivElement>('.vjs-miniview')!
const controlsContainer = app.querySelector<HTMLDivElement>('.vjs-controls')!

const surface = createSurface(canvas, renderOptions, modelOptions)

// Add plugins
surface.addPlugin({
    type:MiniviewPlugin.type,
    options:{
        container: miniviewContainer
    }

})

new ControlsComponent(controlsContainer, surface)

configurePalette(paletteContainer, surface)
new SchemaInspector(surface, inspectorContainer)

surface.model.load({
    url: new URLSearchParams(location.search).get("url") || "/schema-1.json"
})


if (new URLSearchParams(location.search).get("hideRhs") === "true") {
    app.querySelector<HTMLElement>('.vjs-schema-builder-rhs')!.hidden = true
}
