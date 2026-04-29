import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "../landing_page/home/Hero";

//Test Suite for Hero component
describe("Hero Component", () => {
    test("render hero images",() => {
        render(<Hero />);
        const heroImage1 = screen.getByAltText("Hero Image");
        expect(heroImage1).toBeInTheDocument();
        expect(heroImage1).toHaveAttribute("src", "media/homeHero.png");
    });
});