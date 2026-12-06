import gulp from 'gulp';
import sassCompiler from 'gulp-sass';
import * as sass from 'sass';
import imagemin from 'gulp-imagemin';
import mozjpeg from 'imagemin-mozjpeg';
import terser from 'gulp-terser';

const compileSass = sassCompiler(sass);
const { src, dest, series, parallel } = gulp;

// Compila SASS para CSS
export function sassTask() {
    return src('src/scss/**/*.scss')
        .pipe(compileSass({ outputStyle: 'compressed' }).on('error', compileSass.logError))
        .pipe(dest('dist/css'));
}

// Comprime as imagens JPG/JPEG/PNG/GIF/SVG do material de apoio
export function imagesTask() {
    return src('src/images/**/*', { encoding: false })
        .pipe(imagemin([
            mozjpeg({ quality: 75 })
        ]))
        .pipe(dest('dist/images'));
}

// Minifica os arquivos JavaScript
export function scriptsTask() {
    return src('src/js/**/*.js')
        .pipe(terser())
        .pipe(dest('dist/js'));
}

// Executa todas as tarefas
export const build = parallel(sassTask, imagesTask, scriptsTask);
export default build;

// Apelidos para executar cada tarefa individualmente
export { sassTask as sass, imagesTask as images, scriptsTask as scripts };
