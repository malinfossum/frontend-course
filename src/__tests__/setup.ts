// jsdom knows <dialog> but has no showModal() or close(). Just enough of both
// for the tests: they flip the `open` attribute, like the browser does.
// Files that opt into the node environment have no DOM, so skip it there.
if (typeof HTMLDialogElement !== 'undefined') {
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
    this.open = true
  }
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
    this.open = false
  }
}
