import "@testing-library/jest-dom";
import { vi } from "vitest";

vi.stubGlobal("document", document);
vi.stubGlobal("window", window);
