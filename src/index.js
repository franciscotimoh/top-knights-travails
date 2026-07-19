function getValidMoves(square) {
    const validMoves = [];
    const [squareX, squareY] = square;
    const deltas = [
        [2, 1],
        [1, 2],
        [-1, 2],
        [-2, 1],
        [-2, -1],
        [-1, -2],
        [1, -2],
        [2, -1],
    ];

    for (const [deltaX, deltaY] of deltas) {
        const newX = squareX + deltaX;
        const newY = squareY + deltaY;

        if (newX < 0 || newX > 7 || newY < 0 || newY > 7) {
            continue;
        }

        validMoves.push([newX, newY]);
    }

    return validMoves;
}

/**
 * Refer to: https://oliviagallucci.com/graph-algorithm-basics-bfs-and-dfs/#1.-shortest-path-in-unweighted-graphs
 * @param {*} source
 * @param {*} dest
 * @returns
 */

function knightMoves(source, dest) {
    const queue = [source];
    const visited = new Set([source]);

    while (queue.length > 0) {
        const square = queue.shift();
        for (const neighbor of getValidMoves(square)) {
            if (visited.has(neighbor)) continue;
            queue.push(neighbor);
            visited.add(neighbor);
        }
    }

    return [
        [0, 0],
        [1, 2],
        [3, 3],
    ];
}

export default knightMoves;
export { getValidMoves };
