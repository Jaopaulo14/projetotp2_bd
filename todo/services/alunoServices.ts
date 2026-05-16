import { supabase } from "./supabase";

export async function GetAlunos() {
    const {data,error} = await supabase.from("alunos").select("*");
      if (error) {
        console.error("Erro ao buscar alunos:", error);
      } else {
        return data;
      } 
}

export async function AddAluno(nome: string, CPF: string, email: string) {
    const {data,error} = await supabase.from("alunos").insert({nome: nome, CPF: CPF, email: email}).select();

    if (error) {
      console.error("Erro ao adicionar aluno:", error);
    } else {
      await GetAlunos();
    }

  };

  export async function DeleteAluno(id : number) {
    const {error} = await supabase.from("alunos").delete().match({id});

    if (error) {
      console.error("Erro ao excluir aluno:", error);
    } else {
      await GetAlunos();
    }
  };