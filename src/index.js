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

function knightMoves(source, dest) {
    const queue = [source];
    const visited = new Set([`${source[0]},${source[1]}`]);
    const parent = new Map();
    parent.set(source, null);

    const arrayEqual = (arr1, arr2) => {
        return (
            arr1.length === arr2.length &&
            arr1.every((val, index) => val === arr2[index])
        );
    };

    while (queue.length > 0) {
        let square = queue.shift();
        if (arrayEqual(square, dest)) {
            const path = [];
            while (square !== null) {
                path.push(square);
                square = parent.get(square);
            }

            return path.toReversed();
        }

        for (const neighbor of getValidMoves(square)) {
            if (visited.has(`${neighbor[0]},${neighbor[1]}`)) continue;
            queue.push(neighbor);
            visited.add(`${neighbor[0]},${neighbor[1]}`);
            parent.set(neighbor, square);
        }
    }

    return null;
}

export default knightMoves;
export { getValidMoves };
