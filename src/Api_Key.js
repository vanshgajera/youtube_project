// export const Api_Key = 'AIzaSyCuLYTFEOJLorbE4QGr4dp1UqhCAt0P-xw';
// export const Api_Key = 'AIzaSyCnXGOCno2m27eILVQGPNHi5AmlMyHPbno';
// export const Api_Key = 'AIzaSyB9f1CoeAR4TjitPCmMAp04lHToMwS9Fs8';
// export const Api_Key = 'AIzaSyDFndHjcnlzqC64SGKoXR13V-xglpcWa5Q';
let keys = ['AIzaSyCnXGOCno2m27eILVQGPNHi5AmlMyHPbno',
    'AIzaSyCuLYTFEOJLorbE4QGr4dp1UqhCAt0P-xw',
    'AIzaSyCnXGOCno2m27eILVQGPNHi5AmlMyHPbno',
    'AIzaSyB9f1CoeAR4TjitPCmMAp04lHToMwS9Fs8',
    'AIzaSyDFndHjcnlzqC64SGKoXR13V-xglpcWa5Q']

const randomIndex = Math.floor(Math.random() * keys.length);
export const Api_Key = keys[randomIndex];
