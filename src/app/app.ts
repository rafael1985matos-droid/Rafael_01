import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Titulo } from "./titulo/titulo";
import { Paragrafo } from "./paragrafo/paragrafo";
import { Lista } from "./lista/lista";
import { Link } from "./link/link";
import { ImagemSemantica } from "./imagem-semantica/imagem-semantica";
import { TabelaFormulario } from "./tabela-formulario/tabela-formulario";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Titulo, Paragrafo, Lista, Link, ImagemSemantica, TabelaFormulario],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('exercicios');
}
