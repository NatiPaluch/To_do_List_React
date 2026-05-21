 To-Do List — React Native + Expo
Aplicativo de lista de tarefas com persistência local usando AsyncStorage.
 Funcionalidades

 Adicionar tarefas
 Marcar tarefas como concluídas
 Excluir tarefas
 Persistência local — tarefas salvas automaticamente com AsyncStorage
 Tarefas carregadas automaticamente ao abrir o app


Como executar
Pré-requisitos

Node.js instalado
Aplicativo Expo Go no celular (Android | iOS)

Passo a passo
# 1. Clone o repositório
git clone https://github.com/NatiPaluch/To_do_List_React.git
cd To_do_List_React

# 2. Instale as dependências
npm install

# 3. Inicie o projeto
npx expo start
Escaneie o QR Code com o Expo Go (Android) ou a câmera (iOS).
Ou clique na tecla "a" para iniciar no android studio 

 Dependência de persistência
bashnpm install @react-native-async-storage/async-storage

 Teste de persistência

Abra o app
Adicione uma ou mais tarefas
Feche completamente o app
Abra novamente — as tarefas devem aparecer com o mesmo status 