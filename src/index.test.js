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

describe.skip("knightMoves", () => {
    test("returns [[0,0],[2,1],[3,3]] or [[0,0],[1,2],[3,3]] for [0,0],[3,3]", () => {
        const valid = [
            [
                [0, 0],
                [2, 1],
                [3, 3],
            ],
            [
                [0, 0],
                [1, 2],
                [3, 3],
            ],
        ];

        expect(knightMoves([0, 0], [3, 3])).toBeOneOfArrays(valid);
    });

    test("returns [[3,3],[2,1],[0,0]] or [[3,3],[1,2],[0,0]] for [3,3],[0,0]", () => {
        const valid = [
            [
                [3, 3],
                [2, 1],
                [0, 0],
            ],
            [
                [3, 3],
                [1, 2],
                [0, 0],
            ],
        ];

        expect(knightMoves[(3, 3)], [0, 0]).toBeOneOfArrays(valid);
    });
});
