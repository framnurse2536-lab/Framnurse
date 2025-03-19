// @ts-check
import { dispatch as d3_dispatch } from 'd3';
import { renderOnCanvas } from '../actions/divide';
import { utilArrayUniq, utilKeybinding, utilNoAuto, utilRebind } from '../util';

/**
 * @param {iD.Context} context
 * @param {ReturnType<typeof import('./modal_async').uiAsyncModal>} modal
 * @param {string} entityID
 */
export function uiDividePreview(context, modal, entityID) {
  const dispatch = d3_dispatch('change');

  /** @type {d3.Selection<HTMLCanvasElement>} */
  let _canvas;
  const state = { longLength: 1, shortLength: 1, isValid: true };

  /** @this {HTMLInputElement} */
  function renderPreviewCanvas() {
    const projection = context.projection;
    const graph = context.graph();
    const originalWay = graph.entity(entityID);
    const originalNodes = utilArrayUniq(graph.childNodes(originalWay));
    const points = originalNodes.map(n => projection(n.loc));

    const canvas = _canvas.node();
    if (!canvas) return; // should be impossible

    state.isValid = renderOnCanvas(state.shortLength, state.longLength, points, canvas);
    dispatch.call('change', this, state);
  };

  /**
   * @param {d3.Selection} selection
   * @param {'longLength' | 'shortLength'} key
   */
  const createInput = (selection, key) => {
    return selection
      .append('input')
      .attr('type', 'number')
      .attr('step', '1')
      .attr('min', '1')
      .attr('value', state[key])
      .on('keyup.divide-input', function (event) {
        // fast submit
        if (event.keyCode === utilKeybinding.keyCodes.enter) {
          return modal.close(true);
        }

        state[key] = +event.target.value || 1;
        renderPreviewCanvas.call(this);
      })
      .on('blur.divide-input', renderPreviewCanvas)
      .call(utilNoAuto);
  };

  /** @param {d3.Selection} selection */
  const render = (selection) => {
    const form = selection
      .append('form')
      .attr('class', 'divide-modal');

    _canvas = selection
      .append('canvas')
      .style('width', '100%')
      .style('min-height', '300px');


    const long = createInput(form, 'longLength');

    form
      .append('span')
      .text('×');

    createInput(form, 'shortLength');

    // focus the first input field
    long.node()?.focus();
    long.node()?.select();

    renderPreviewCanvas();
  };

  return utilRebind(render, dispatch, 'on');
}
