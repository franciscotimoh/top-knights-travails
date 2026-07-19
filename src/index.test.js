import knightMoves from "./index.js";
import { getValidMoves } from "./index.js";

expect.extend({
    toBeOneOfArrays(actual, expectedArrays) {
        const pass = expectedArrays.some((expected) =>
            this.equals(actual, expected),
        );

        if (pass) {
            return {
                message: () =>
                    `expected array not to be one of the specified options`,
                pass: true,
            };
        } else {
            return {
                message: () =>
                    `expected ${JSON.stringify(actual)} to be one of: ${JSON.stringify(expectedArrays)}`,
                pass: false,
            };
        }
    },
});

describe("getValidMoves", () => {
    const sort2D = (arr) => arr.map((sub) => [...sub].sort()).sort();

    test("[0,0] returns [1,2], [2,1]", () => {
        expect(sort2D(getValidMoves([0, 0]))).toEqual(
            sort2D([
                [1, 2],
                [2, 1],
            ]),
        );
    });

    test("[4,4] returns all 8 options", () => {
        expect(sort2D(getValidMoves([4, 4]))).toEqual(
            sort2D([
                [6, 5],
                [5, 6],
                [3, 6],
                [2, 5],
                [2, 3],
                [3, 2],
                [5, 2],
                [6, 3],
            ]),
        );
    });

    test("[7,7] returns [5,6], [6,5]", () => {
        expect(sort2D(getValidMoves([7, 7]))).toEqual(
            sort2D([
                [5, 6],
                [6, 5],
            ]),
        );
    });
});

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

const isValidKnightPath = (path, source, dest) => {
    if (path[0].toString() !== source.toString()) return false;
    if (path[path.length - 1].toString() !== dest.toString()) return false;

    for (let i = 0; i < path.length - 1; i++) {
        const [x1, y1] = path[i];
        const [x2, y2] = path[i + 1];
        const dx = x2 - x1;
        const dy = y2 - y1;
        const isLegalMove = deltas.some(
            ([ddx, ddy]) => ddx === dx && ddy === dy,
        );
        if (!isLegalMove) return false;
    }

    return true;
};

describe("knightMoves - path validity", () => {
    test("start equals destination returns single-square path", () => {
        const path = knightMoves([0, 0], [0, 0]);
        expect(path).toEqual([[0, 0]]);
    });

    test("[0,0] to [7,7] takes exactly 6 moves (7 squares)", () => {
        const path = knightMoves([0, 0], [7, 7]);
        expect(path).toHaveLength(7);
        expect(isValidKnightPath(path, [0, 0], [7, 7])).toBe(true);
    });

    test("[7,7] to [0,0] also takes exactly 6 moves", () => {
        const path = knightMoves([7, 7], [0, 0]);
        expect(path).toHaveLength(7);
        expect(isValidKnightPath(path, [7, 7], [0, 0])).toBe(true);
    });

    test("path length is symmetric regardless of direction", () => {
        const forward = knightMoves([1, 0], [6, 7]);
        const backward = knightMoves([6, 7], [1, 0]);
        expect(forward.length).toBe(backward.length);
    });
});
