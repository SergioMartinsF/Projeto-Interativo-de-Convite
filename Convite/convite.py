import random
import tkinter as tk
from tkinter import messagebox


def clicou_sim():
  messagebox.showinfo(
      "Oba! ❤️", "Excelente escolha! Já pode ir escolhendo o restaurante! 🍝🍷"
  )
  root.destroy()


def fugir_botao(event):
  # Gera posições aleatórias para o botão NÃO 'fugir' dentro da janela
  novo_x = random.randint(30, 280)
  novo_y = random.randint(120, 230)
  btn_nao.place(x=novo_x, y=novo_y)


# Configuração da janela principal
root = tk.Tk()
root.title("Convite Especial ✨")
root.geometry("400x300")
root.resizable(False, False)
root.configure(bg="#ffe6e8")  # Fundo rosa claro

# Centralizar a janela na tela
largura_tela = root.winfo_screenwidth()
altura_tela = root.winfo_screenheight()
x = (largura_tela // 2) - (400 // 2)
y = (altura_tela // 2) - (300 // 2)
root.geometry(f"400x300+{x}+{y}")

# Título do convite
label = tk.Label(
    root,
    text="Aceita jantar comigo hoje? ❤️",
    font=("Arial", 15, "bold"),
    bg="#ffe6e8",
    fg="#222222",
)
label.pack(pady=40)

# Botão SIM
btn_sim = tk.Button(
    root,
    text="Sim! 😍",
    font=("Arial", 11, "bold"),
    bg="#4CAF50",
    fg="white",
    relief="flat",
    command=clicou_sim,
    width=8,
)
btn_sim.place(x=90, y=150)

# Botão NÃO (que vai fugir)
btn_nao = tk.Button(
    root,
    text="Não 😢",
    font=("Arial", 11, "bold"),
    bg="#f44336",
    fg="white",
    relief="flat",
    width=8,
)
btn_nao.place(x=230, y=150)

# Detecta a aproximação do ponteiro do mouse no botão NÃO
btn_nao.bind("<Enter>", fugir_botao)

root.mainloop()