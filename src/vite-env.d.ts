/* CSS Modules type declaration
   Tells TypeScript that *.module.css imports return a
   Record<string, string> of class name mappings.        */
declare module "*.module.css" {
  const classes: Record<string, string>;
  export default classes;
}
