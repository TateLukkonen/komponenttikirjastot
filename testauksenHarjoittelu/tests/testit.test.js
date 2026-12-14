import { describe, it, expect } from "vitest";
import { kertaaKaksi, onParillinen, muodostaNimi } from "../src/utils/testattavat";

describe("kerttaaKaksi", () => {
    it("2 x 2 = 4", () => {
        expect(kertaaKaksi(2,{})).toBe(4)
    })
    it("3 x 2 != 4", () => {
        expect(kertaaKaksi(3,{})).not.toBe(4)
    })
})

describe("onParillinen", () => {
    it("2 on parillinen luku", () => {
        expect(onParillinen(2,{})).toBe(true)
    })
    it("3 on pariton luku", () => {
        expect(onParillinen(3,{})).toBe(false)
    })
})

describe("muodostaNimi", () => {
    it("Yhdistä etu- ja sukunimi", () => {
        expect(muodostaNimi("etu","suku",{})).toBe("etu suku")
    })
    it("Poistaa ylimääräset välit", () => {
        expect(muodostaNimi(" etu "," suku ",{})).toBe("etu suku")
    })
})