# Quicklist - Lista de Compras Interativa

<div align="center">

## Projeto de Aprendizado - RocketSeat

Uma aplicação web simples e responsiva para gerenciar a lista de compras da semana.

</div>

---

## 📋 Sobre o Projeto

Este é um desafio do programa de aprendizado da **RocketSeat**, onde o objetivo foi desenvolver o **Quicklist**, uma aplicação de lista de compras funcional que permite:

- ✅ **Adicionar novos itens** à lista de compras
- ✅ **Marcar como concluídos** os itens já comprados
- ✅ **Remover itens** quando não forem mais necessários
- ✅ **Interface responsiva** que funciona em desktop e mobile
- ✅ **Feedback visual** ao remover itens com mensagem de alerta

O projeto foi desenvolvido para consolidar conhecimentos em **JavaScript vanilla**, manipulação do DOM e boas práticas de desenvolvimento front-end.

---

## 🛠️ Tecnologias Utilizadas

### **Frontend**

| Tecnologia | Descrição | Versão |
|-----------|-----------|---------|
| **HTML5** | Estrutura semântica da aplicação | - |
| **CSS3** | Estilização responsiva com variáveis CSS e media queries | - |
| **JavaScript (Vanilla)** | Lógica interativa sem dependências externas | ES6+ |

### **Recursos Adicionais**

- **Google Fonts** - Fonte Inter para uma tipografia moderna e limpa
- **SVG Icons** - Ícones vetoriais para melhor qualidade visual em qualquer resolução
- **CSS Custom Properties (Variables)** - Para gerenciamento centralizado de cores e estilos

---

## 💻 Estrutura do Projeto

```
012-Lista-de-compras/
├── index.html          # Estrutura HTML da aplicação
├── scripts.js          # Lógica JavaScript da aplicação
├── style.css           # Estilização da aplicação
├── README.md           # Documentação do projeto
└── assets/             # Pasta com recursos visuais
    ├── logo.png        # Logo da aplicação
    ├── recycle.svg     # Ícone de lixeira para remover itens
    ├── alert.svg       # Ícone de alerta para mensagens
    └── close.svg       # Ícone de fechar alerta
```

---

## 🎯 Funcionalidades Implementadas

### 1. **Adicionar Itens**
- Formulário com input de texto e botão "Adicionar item"
- Validação de campos vazios
- Capitalização automática do primeiro caractere
- Limpeza do input após adicionar

```javascript
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const itemText = input.value.trim();
  if (itemText === '') return;
  
  const capitalizedText = itemText.charAt(0).toUpperCase() + itemText.slice(1).toLowerCase();
  // ... criação do elemento
});
```

### 2. **Marcar como Concluído**
- Checkbox em cada item da lista
- Alteração visual (riscado) quando marcado
- Uso de event delegation para eficiência
- Classes CSS para estilização dinâmica

```javascript
list.addEventListener('change', (event) => {
  if (event.target.type === 'checkbox') {
    const li = event.target.parentElement;
    if (event.target.checked) {
      li.classList.add('completed');
    } else {
      li.classList.remove('completed');
    }
  }
});
```

### 3. **Remover Itens**
- Ícone de lixeira para cada item
- Remoção dinâmica do DOM
- Alerta visual confirmando a ação
- Desaparecimento automático do alerta após 3 segundos

```javascript
list.addEventListener('click', (event) => {
  if (event.target.alt === 'Lixeira') {
    event.target.parentElement.remove();
    showAlert();
  }
});
```

### 4. **Alerta de Remoção**
- Mensagem visual quando um item é removido
- Botão para fechar manualmente o alerta
- Ocultamento automático após 3 segundos

---

## 📱 Design Responsivo

A aplicação foi desenvolvida com **Mobile First**, garantindo ótima experiência em:

- 📱 **Smartphones** (320px e acima)
- 📱 **Tablets** (768px e acima)  
- 💻 **Desktop** (1024px e acima)

### Recursos de Responsividade

- Layout flexível com `flexbox`
- Media queries para ajustes específicos por resolução
- Fonte escalável com unidades relativas
- Viewport meta tag configurada

---

## 📚 Conceitos de JavaScript Aprendidos

Este projeto colocou em prática os seguintes conceitos:

### **Seletores e Manipulação do DOM**
- `document.querySelector()` - Seletor CSS
- `document.getElementById()` - Seleção por ID
- `appendChild()` - Adicionar elementos filhos
- `classList.add()` e `classList.remove()` - Manipular classes CSS

### **Eventos e Event Listeners**
- `addEventListener()` - Registrar listeners de eventos
- `event.preventDefault()` - Prevenir comportamento padrão
- Event delegation para eficiência (ouvir elementos pai)
- Diferentes tipos de eventos: `submit`, `change`, `click`

### **Manipulação de Strings**
- `trim()` - Remover espaços em branco
- `charAt()` e `slice()` - Manipulação de caracteres
- `toUpperCase()` e `toLowerCase()` - Capitalização

### **Elementos Dinâmicos**
- `document.createElement()` - Criar novos elementos
- Template literals (backticks) - Sintaxe clara e legível
- `parentElement` - Navegação pelo DOM

### **Temporizadores**
- `setTimeout()` - Executar código após um tempo

---

## 🎓 O que Foi Aprendido

✅ Aplicar conceitos de JavaScript vanilla sem frameworks  
✅ Manipular o DOM de forma eficiente  
✅ Usar event delegation para otimizar performance  
✅ Estruturar HTML semântico  
✅ Desenvolver CSS responsivo com custom properties  
✅ Criar feedback visual para melhor UX  
✅ Validar entradas do usuário  
✅ Pensar em boas práticas de código limpo  

---

## 📝 Notas Adicionais

- **Sem dependências externas**: Todo o código foi desenvolvido com JavaScript vanilla
- **Performance otimizada**: Uso de event delegation em vez de múltiplos listeners
- **Acessibilidade**: Elementos semânticos e estrutura HTML adequada
- **Manutenibilidade**: Código bem comentado e estruturado

<div align="center">

**Desenvolvido como projeto de aprendizado**

</div>
