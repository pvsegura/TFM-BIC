import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { readContactChannels } from "./contact-channels.js";
import { ContactButtons, FloatingWhatsApp } from "./contact-links.js";

describe("contact buttons", () => {
  it("lead to the contact page while nothing is configured, and offer no email", () => {
    render(
      <MemoryRouter>
        <ContactButtons compact />
        <FloatingWhatsApp />
      </MemoryRouter>,
    );

    for (const link of screen.getAllByRole("link")) {
      expect(link).toHaveAttribute("href", "/kontakt");
    }
    expect(screen.getAllByRole("link")).toHaveLength(2);
    expect(screen.queryByText(/e-?mail/i)).not.toBeInTheDocument();
  });
});

describe("the WhatsApp setting", () => {
  const channels = (value: string) => readContactChannels({ VITE_CONTACT_WHATSAPP: value });

  it("takes a number, however it is written", () => {
    expect(channels("+48 500 100 200")).toMatchObject({
      whatsappHref: "https://wa.me/48500100200",
      whatsappDisplay: "+48500100200",
    });
  });

  it("takes a group's invitation link, and no other address", () => {
    const group = "https://chat.whatsapp.com/AbC123dEf456GhI789jKl0";
    expect(channels(group)).toMatchObject({ whatsappHref: group, whatsappDisplay: null });
    expect(channels("https://example.com/12345678901")).toMatchObject({ whatsappHref: null });
  });
});
