import * as helmetAsyncNamespace from "react-helmet-async";

const helmetAsync = Reflect.get(helmetAsyncNamespace, "default") ?? helmetAsyncNamespace;

export const Helmet = helmetAsync.Helmet ?? helmetAsyncNamespace.Helmet;
export const HelmetProvider =
  helmetAsync.HelmetProvider ?? helmetAsyncNamespace.HelmetProvider;
