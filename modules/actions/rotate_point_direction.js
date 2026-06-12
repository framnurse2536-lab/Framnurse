import { utilNormalizeAzimuthDegrees } from '../util/direction_degrees';


export function actionRotatePointDirection(entityID, deltaDegrees) {
    return function(graph) {
        var entity = graph.hasEntity(entityID);
        if (!entity || entity.type !== 'node') return graph;

        var direction = Number(entity.tags.direction);
        if (!isFinite(direction)) return graph;

        var next = utilNormalizeAzimuthDegrees(direction + deltaDegrees);

        // Keep values aligned with iD direction tagging (whole degrees).
        next = Math.round(next);
        var nextDirection = next.toString();
        if (nextDirection === entity.tags.direction) return graph;

        var tags = Object.assign({}, entity.tags, { direction: nextDirection });
        return graph.replace(entity.update({ tags: tags }));
    };
}
