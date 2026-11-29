// Digital Storage v1.1.1. Copy order: English, Brazilian Portuguese, Mexican Spanish.
const descriptions = {
  storage_terminal: [
    'Use the Storage Terminal to browse, search, deposit and withdraw items from the shared inventory. Place it next to a network block or connect it with a Network Cable. The Storage Center must be online.',
    'Use o Terminal de Armazenamento para consultar, buscar, depositar e retirar itens do inventário compartilhado. Coloque o terminal junto a um bloco da rede ou conecte-o com um Cabo de Rede. A Central de Armazenamento precisa estar online.',
    'Usa la Terminal de Almacenamiento para consultar, buscar, depositar y retirar objetos del inventario compartido. Colócala junto a un bloque de la red o conéctala con un Cable de Red. El Centro de Almacenamiento debe estar en línea.',
  ],
  crafting_terminal: [
    'Provides the same shared inventory as the Storage Terminal and adds a crafting grid. Connect it to an online network to access stored ingredients and craft in the same interface.',
    'Oferece o mesmo inventário compartilhado do Terminal de Armazenamento e inclui uma grade de fabricação. Conecte-o a uma rede online para acessar os ingredientes armazenados e fabricar itens na mesma interface.',
    'Ofrece el mismo inventario compartido que la Terminal de Almacenamiento e incluye una cuadrícula de fabricación. Conéctala a una red en línea para acceder a los ingredientes guardados y fabricar objetos en la misma interfaz.',
  ],
  blueprint_terminal: [
    'Reserved for managing crafting blueprints. Digital Storage v1.1.1 recognizes the block as part of the network. Blueprint editing is unavailable in this version.',
    'Reservado ao gerenciamento de projetos de fabricação. O Digital Storage v1.1.1 reconhece o bloco como parte da rede. A edição de projetos ainda está indisponível nessa versão.',
    'Reservada para gestionar planos de fabricación. Digital Storage v1.1.1 reconoce el bloque como parte de la red. La edición de planos aún no está disponible en esta versión.',
  ],
  storage_center: [
    'Powers and controls a digital storage network. Supply Dorios Energy and connect a drive with at least one storage cell. Use one Storage Center per connected network.',
    'Alimenta e controla uma rede de armazenamento digital. Forneça Dorios Energy e conecte uma unidade com pelo menos uma célula de armazenamento. Use uma Central de Armazenamento por rede conectada.',
    'Alimenta y controla una red de almacenamiento digital. Suministra Dorios Energy y conecta una unidad con al menos una celda de almacenamiento. Usa un Centro de Almacenamiento por cada red conectada.',
  ],
  storage_cell_drive: [
    'Holds up to 16 storage cells. Connect the drive to a Storage Center and insert cells to add their capacity to the shared inventory.',
    'Comporta até 16 células de armazenamento. Conecte a unidade à Central de Armazenamento e insira células para somar a capacidade delas ao inventário compartilhado.',
    'Admite hasta 16 celdas de almacenamiento. Conecta la unidad a un Centro de Almacenamiento e inserta las celdas para sumar su capacidad al inventario compartido.',
  ],
  import_buffer: [
    'Feeds items into an online storage network. Load its input slots by hand or with automation. The buffer deposits the items as space becomes available in the network.',
    'Envia itens para uma rede de armazenamento online. Abasteça os espaços de entrada à mão ou com automação. O buffer deposita os itens conforme houver espaço na rede.',
    'Envía objetos a una red de almacenamiento en línea. Llena las ranuras de entrada a mano o con automatización. El búfer deposita los objetos a medida que hay espacio en la red.',
  ],
  export_buffer: [
    'Keeps selected items available for pickup or automation. Place an item in a filter slot and the buffer pulls matching items from the online network into the output slots below it.',
    'Mantém os itens escolhidos disponíveis para retirada ou automação. Coloque um item no espaço de filtro para que o buffer puxe itens iguais da rede online e os coloque nos espaços de saída abaixo.',
    'Mantiene los objetos elegidos disponibles para retirarlos o usarlos con automatización. Coloca un objeto en una ranura de filtro y el búfer extraerá objetos iguales de la red en línea hacia las ranuras de salida de abajo.',
  ],
  storage_transfer_station: [
    'Moves stored items from one storage cell to another. Put the source cell on the left and the destination on the right. Both cells must be detached from their networks, and the destination needs free capacity.',
    'Transfere itens armazenados de uma célula para outra. Coloque a célula de origem à esquerda e a de destino à direita. As duas células precisam estar desvinculadas das redes, e o destino precisa ter espaço livre.',
    'Transfiere objetos almacenados de una celda a otra. Coloca la celda de origen a la izquierda y la de destino a la derecha. Ambas celdas deben estar desvinculadas de sus redes y el destino necesita espacio libre.',
  ],
  network_cable: [
    'Connects storage blocks that are too far apart to touch. Run the cable from the Storage Center or another connected block to a drive, terminal or buffer to extend the same network.',
    'Conecta blocos de armazenamento separados. Passe o cabo da Central de Armazenamento ou de outro bloco conectado até uma unidade, terminal ou buffer para estender a mesma rede.',
    'Conecta bloques de almacenamiento separados. Tiende el cable desde el Centro de Almacenamiento u otro bloque conectado hasta una unidad, terminal o búfer para extender la misma red.',
  ],
  fluxite_block: [
    'A compact form of Fluxite used in crafting. Combine nine pieces of Fluxite into one block, or convert the block back into nine pieces when needed.',
    'Forma compacta de Fluxita usada em receitas. Junte nove unidades de Fluxita para montar um bloco ou converta o bloco de volta em nove unidades quando precisar.',
    'Forma compacta de Fluxita que se usa en recetas. Combina nueve piezas de Fluxita para fabricar un bloque o convierte el bloque de nuevo en nueve piezas cuando las necesites.',
  ],
};

exports.digitalStorageBlockProfiles = Object.fromEntries(
  Object.entries(descriptions).map(([id, [description]]) => [id, {description, descriptionInOverview: true}]),
);

exports.digitalStorageBlockTranslations = Object.fromEntries(
  Object.values(descriptions).map(([en, pt, es]) => [en, [pt, es]]),
);
