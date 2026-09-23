import { For } from "solid-js";

function SizeTable(props) {
  return (
    <div class="size-table">
      <table>
        <thead>
          <tr>
            <For each={props.table.columnas}>{(col) => <th scope="col">{col}</th>}</For>
          </tr>
        </thead>
        <tbody>
          <For each={props.table.filas}>
            {(row) => (
              <tr>
                <For each={row}>
                  {(cell, i) => (i() === 0 ? <th scope="row">{cell}</th> : <td>{cell}</td>)}
                </For>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  );
}

export default SizeTable;
