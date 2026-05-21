export function actionRotatePointDirection(entityID, deltaDegrees) {
    return function(graph) {
        var entity = graph.hasEntity(entityID);
        if (!entity || entity.type !== 'node') return graph;

        var direction = Number(entity.tags.direction);
        if (!isFinite(direction)) return graph;

        var next = (direction + deltaDegrees) % 360;
        if (next < 0) next += 360;
        if (Object.is(next, -0)) next = 0;

        // Keep precision stable while dragging.
        next = Math.round(next * 1000000) / 1000000;
        var nextDirection = next.toString();
        if (nextDirection === entity.tags.direction) return graph;

        var tags = Object.assign({}, entity.tags, { direction: nextDirection });
        return graph.replace(entity.update({ tags: tags }));
    };
}
