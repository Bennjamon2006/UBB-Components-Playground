// Este archivo debe cambiar, la idea es que en un futuro estos estilos se puedan cargar desde endpoints del backend, pero por ahora se cargan desde este archivo.

import type { Stylesheet } from "../types/Stylesheet";
import fakeStylesService from "./fakeStylesService";

const getAllStyleSheets = async (): Promise<Stylesheet[]> => {
  return fakeStylesService.getAllStyleSheets();
};

const getStyleSheet = async (styleName: string): Promise<Stylesheet | null> => {
  return fakeStylesService.getStyleSheet(styleName);
};

const stylesService = {
  getAllStyleSheets,
  getStyleSheet,
};

export default stylesService;
