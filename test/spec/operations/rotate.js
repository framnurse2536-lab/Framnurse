describe('iD.operationRotate', function () {
    var fakeContext;
    var graph;

    beforeEach(function () {
        fakeContext = {
            graph: function () { return graph; },
            map: function () {
                return {
                    extent: function () { return iD.geoExtent(); }
                };
            },
            inIntro: function () { return false; },
            connection: function () { return null; },
            hasHiddenConnections: function () { return false; },
            entity: function (id) { return graph.entity(id); },
            enter: function () {}
        };
    });

    it('is available for points with numeric direction tags', function () {
        var node = new iD.osmNode({ id: 'n', tags: { direction: '45' } });
        graph = new iD.coreGraph([node]);

        var result = iD.operationRotate(fakeContext, [node.id]).available();
        expect(result).to.be.ok;
    });

    it('is not available for points with non-numeric direction tags', function () {
        var node = new iD.osmNode({ id: 'n', tags: { direction: 'forward' } });
        graph = new iD.coreGraph([node]);

        var result = iD.operationRotate(fakeContext, [node.id]).available();
        expect(result).to.be.not.ok;
    });

    it('is available for multi-node geometries', function () {
        var node1 = new iD.osmNode({ id: 'n1', loc: [0, 0] });
        var node2 = new iD.osmNode({ id: 'n2', loc: [1, 0] });
        var way = new iD.osmWay({ id: 'w', nodes: [node1.id, node2.id] });
        graph = new iD.coreGraph([node1, node2, way]);

        var result = iD.operationRotate(fakeContext, [way.id]).available();
        expect(result).to.be.ok;
    });
});
