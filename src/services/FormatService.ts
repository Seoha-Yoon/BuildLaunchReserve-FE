class Format {
  public static dateISOFormat = function (this: any, date: Date): string {
    return date.toISOString().split("T")[0];
  };
}
export default Format;
