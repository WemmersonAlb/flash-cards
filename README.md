# 📚 Flashcards App

Aplicativo web de flashcards otimizado para uso mobile em orientação paisagem (celular deitado). Perfeito para estudar vocabulário, conceitos, ou qualquer conteúdo que precise de memorização.

## ✨ Funcionalidades

- **Importação via CSV**: Cole texto formatado e crie seus flashcards instantaneamente
- **Interação Intuitiva**: 
  - Toque para virar o card
  - Deslize para navegar entre cards
- **Persistência de Dados**: Cards salvos automaticamente no navegador
- **Embaralhar**: Misture a ordem dos cards para melhor memorização
- **Excluir Cards**: Remova cards que já dominou
- **Adicionar Mais**: Importe novos cards a qualquer momento
- **Design Responsivo**: Otimizado para mobile landscape

## 🚀 Como Usar

### 1. Abrir o App
Abra o arquivo `index.html` no navegador do seu celular (ou qualquer navegador).

### 2. Importar Cards

Cole seu conteúdo no formato CSV:
```
frente,verso,categoria
Olá,Hello,Cumprimentos
Casa,House,Vocabulário
Gato,Cat,Animais
```

**Formato:**
- **Coluna 1**: Texto da frente do card
- **Coluna 2**: Texto do verso do card
- **Coluna 3**: Categoria (opcional, padrão: "Geral")

### 3. Estudar

- **📱 Vire o celular**: Use em modo paisagem para melhor experiência
- **👆 Toque**: Vira o card (mostra a resposta)
- **👈 Deslize para esquerda**: Próximo card
- **👉 Deslize para direita**: Card anterior

### 4. Controles

- **🔀 Embaralhar**: Mistura a ordem dos cards
- **🗑️ Excluir**: Remove o card atual
- **➕ Adicionar**: Importa mais cards

## 🎮 Atalhos de Teclado (Desktop)

- **Seta Esquerda** → Card anterior
- **Seta Direita** → Próximo card
- **Espaço/Enter** → Virar card

## 💾 Armazenamento

Os flashcards são salvos automaticamente no **LocalStorage** do navegador:
- Dados persistem mesmo após fechar o navegador
- Botão "Carregar Cards Salvos" disponível ao retornar
- Cada atualização (importar, excluir, embaralhar) salva automaticamente

## 🛠️ Tecnologias

- **HTML5**: Estrutura semântica
- **CSS3**: Design responsivo com animações
- **JavaScript Vanilla**: Lógica de interação e armazenamento
- **LocalStorage API**: Persistência de dados

## 📱 Compatibilidade

- ✅ Chrome/Safari Mobile
- ✅ Firefox Mobile
- ✅ Chrome/Firefox/Edge Desktop
- ✅ Qualquer navegador moderno com suporte a ES6

## 📂 Estrutura do Projeto

```
flashcards/
├── index.html      # Estrutura HTML
├── styles.css      # Estilos e animações
├── script.js       # Lógica da aplicação
└── README.md       # Documentação
```

## 🎨 Personalização

### Alterar Cores
Edite as variáveis de gradiente em `styles.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Ajustar Tamanho do Card
Modifique em `styles.css`:
```css
.flashcard {
    max-width: 700px;
    max-height: 400px;
}
```

## 📝 Exemplo de Uso

**Estudando Inglês:**
```csv
Good morning,Bom dia,Cumprimentos
Thank you,Obrigado,Educação
Water,Água,Vocabulário Básico
```

**Estudando Programação:**
```csv
const,Declara constante imutável,JavaScript
function,Define uma função,JavaScript
SELECT,Consulta dados no BD,SQL
```

## 🔒 Privacidade

- Todos os dados ficam armazenados localmente no navegador
- Nenhuma informação é enviada para servidores externos
- Você tem controle total sobre seus dados

## 🐛 Solução de Problemas

**Cards não salvam:**
- Verifique se o LocalStorage está habilitado no navegador
- Navegação anônima pode não persistir dados

**Importação falha:**
- Verifique se o formato CSV está correto
- Certifique-se de ter pelo menos 2 colunas (frente,verso)

**Swipe não funciona:**
- Use o app em um dispositivo touch ou modo responsivo
- Em desktop, use as setas do teclado

## 📄 Licença

Projeto livre para uso pessoal e educacional.

---

Feito com ❤️ para facilitar o aprendizado
