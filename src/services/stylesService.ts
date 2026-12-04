// Este archivo debe cambiar, la idea es que en un futuro estos estilos se puedan cargar desde endpoints del backend, pero por ahora se cargan desde este archivo.

import type { AvailableStylesheet } from "../types/AvailableStylesheet";
import type { Stylesheet } from "../types/Stylesheet";
import fakeStylesService from "./fakeStylesService";

const getAllStyleSheets = async (): Promise<Stylesheet[]> => {
  return fakeStylesService.getAllStyleSheets();
};

const getStyleSheet = async (styleName: string): Promise<Stylesheet | null> => {
  return fakeStylesService.getStyleSheet(styleName);
};

const getAvailableStylesheets = async (): Promise<AvailableStylesheet[]> => {
  return fakeStylesService.getAvailableStylesheets();
};

const stylesService = {
  getAllStyleSheets,
  getStyleSheet,
  getAvailableStylesheets,
};

export default stylesService;
