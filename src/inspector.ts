import {
    Base,
    isNode,
    isPort,
    VanillaInspector,
    Surface
} from "@visuallyjs/browser-ui"
import { datatypes, cardinalities } from "./definitions";
import {
    PROPERTY_CARDINALITY,
    TABLE, VIEW, COLUMN, RELATIONSHIP
} from "./constants";

const TMPL_TABLE = "tmplTable"
const TMPL_VIEW = "tmplView"
const TMPL_COLUMN = "tmplColumn"
const TMPL_RELATIONSHIP = "tmplRelationship"

const inspectorTemplates = {
    [TMPL_TABLE]: `
        <div class="vjs-schema-inspector">
            <div>Table Name</div>
            <input type="text" vjs-att="name" vjs-focus="true"/>
        </div>
    `,
    [TMPL_VIEW]: `
        <div class="vjs-schema-inspector">
            <div>View Name</div>
            <input type="text" vjs-att="name" vjs-focus="true"/>
            <div>Query</div>
            <textarea vjs-att="query" rows="10"></textarea>
        </div>
    `,
    [TMPL_COLUMN]: `
        <div class="vjs-schema-inspector">
            <div>Name</div>
            <input type="text" vjs-att="name" vjs-focus="true"/>
            <div>Datatype</div>
            ${datatypes.map(d => `
                <label>
                    <input type="radio" vjs-att="datatype" name="datatype" value="${d.id}"/>${d.description}
                </label>
            `).join('')}
        </div>
    `,
    [TMPL_RELATIONSHIP]: `
        <div class="vjs-schema-inspector">
            <div>Cardinality</div>
            ${cardinalities.map(c => `
                <label>
                    <input type="radio" name="${PROPERTY_CARDINALITY}" vjs-att="${PROPERTY_CARDINALITY}" value="${c.id}"/>${c.name}
                </label>
            `).join('')}
        </div>
    `
}

export class SchemaInspector extends VanillaInspector {
    constructor(surface: Surface, container: HTMLElement) {
        super({
            ui: surface as any,
            container,
            templateResolver: (obj: Base) => {
                const ct = isNode(obj) ? obj.data.type : isPort(obj) ? COLUMN : RELATIONSHIP
                
                switch (ct) {
                    case TABLE: return inspectorTemplates[TMPL_TABLE]
                    case VIEW: return inspectorTemplates[TMPL_VIEW]
                    case COLUMN: return inspectorTemplates[TMPL_COLUMN]
                    case RELATIONSHIP: return inspectorTemplates[TMPL_RELATIONSHIP]
                    default: return ""
                }
            }
        })
    }
}
