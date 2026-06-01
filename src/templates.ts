export const tableTemplate = `
<div class="vjs-schema-table vjs-schema-element">
    <div class="vjs-schema-element-name">
        <div class="vjs-schema-delete vjs-schema-delete-vertex" title="Click to delete"></div>
        <span>{{name}}</span>
        <div class="vjs-schema-buttons">
            <div class="vjs-schema-edit-name vjs-schema-edit" title="Click to edit table name"></div>
            <div class="vjs-schema-new-column vjs-schema-add" title="Click to add a new column"></div>
        </div>
    </div>
    <div class="vjs-schema-table-columns">
        <r-each in="columns" key="id">
            <div class="vjs-schema-table-column" data-type="{{datatype}}" data-primary-key="{{primaryKey}}" data-vjs-port="{{id}}" data-vjs-scope="{{datatype}}" data-vjs-source="true" data-vjs-target="true">
                <div class="vjs-schema-table-column-delete vjs-schema-delete" data-id="{{id}}"></div>
                <div><span>{{name}}</span></div>
                <div class="vjs-schema-table-column-edit vjs-schema-edit" data-id="{{id}}"></div>
            </div>
        </r-each>
    </div>
</div>
`;

export const viewTemplate = `
<div class="vjs-schema-view vjs-schema-element">
    <div class="vjs-schema-element-name">
        <div class="vjs-schema-delete vjs-schema-delete-vertex" title="Click to delete"></div>
        <span>{{name}}</span>
        <div class="vjs-schema-buttons">
            <div class="vjs-schema-edit-name vjs-schema-edit" title="Click to edit view name"></div>
        </div>
    </div>
    <div class="vjs-schema-view-details">
        <div class="vjs-schema-view-delete vjs-schema-delete" title="Click to delete"></div>
        <span>{{query}}</span>
    </div>
</div>
`;
