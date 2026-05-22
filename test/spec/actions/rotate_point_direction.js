describe('iD.actionRotatePointDirection', function () {
    it('rotates a numeric direction clockwise', function () {
        var node = new iD.osmNode({ tags: { direction: '350' } });
        var graph = iD.actionRotatePointDirection(node.id, 20)(new iD.coreGraph([node]));

        expect(graph.entity(node.id).tags.direction).to.eql('10');
    });

    it('rotates a numeric direction counterclockwise', function () {
        var node = new iD.osmNode({ tags: { direction: '5' } });
        var graph = iD.actionRotatePointDirection(node.id, -15)(new iD.coreGraph([node]));

        expect(graph.entity(node.id).tags.direction).to.eql('350');
    });

    it('does nothing for non-numeric directions', function () {
        var node = new iD.osmNode({ tags: { direction: 'forward' } });
        var graph = iD.actionRotatePointDirection(node.id, 45)(new iD.coreGraph([node]));

        expect(graph.entity(node.id).tags.direction).to.eql('forward');
    });

    it('rounds rotated direction to whole degrees', function () {
        var node = new iD.osmNode({ tags: { direction: '10' } });
        var graph = iD.actionRotatePointDirection(node.id, 0.123456)(new iD.coreGraph([node]));

        expect(graph.entity(node.id).tags.direction).to.eql('10');
    });
});
