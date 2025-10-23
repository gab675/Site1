const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.scrollto,
		C3.Behaviors.solid,
		C3.Behaviors.Physics,
		C3.Behaviors.DragnDrop,
		C3.Behaviors.Bullet,
		C3.Behaviors.destroy,
		C3.Behaviors.Anchor,
		C3.Behaviors.Sin
	];
};
self.C3_JsPropNameTable = [
	{Plataforma: 0},
	{CentrarEm: 0},
	{Carro: 0},
	{Sólido: 0},
	{Chão: 0},
	{Chão2: 0},
	{b465_470911_362649410454847_1688727739_o: 0},
	{Física: 0},
	{Bola: 0},
	{Sprite: 0},
	{SJDUHEF: 0},
	{JHB: 0},
	{Sprite2: 0},
	{ArrastarSoltar: 0},
	{Quadrado: 0},
	{Quadrado2: 0},
	{UHUH: 0},
	{Projétil: 0},
	{DestruirForaDoLayout: 0},
	{TFTT: 0},
	{Âncora: 0},
	{Arvore: 0},
	{Maça: 0},
	{Fosforo: 0},
	{Senóide: 0},
	{Fosforo2: 0},
	{mola: 0}
];

self.InstanceType = {
	Carro: class extends self.ISpriteInstance {},
	Chão: class extends self.ISpriteInstance {},
	Chão2: class extends self.ISpriteInstance {},
	b465_470911_362649410454847_1688727739_o: class extends self.ISpriteInstance {},
	Bola: class extends self.ISpriteInstance {},
	Sprite: class extends self.ISpriteInstance {},
	SJDUHEF: class extends self.ISpriteInstance {},
	JHB: class extends self.ISpriteInstance {},
	Sprite2: class extends self.ISpriteInstance {},
	Quadrado: class extends self.ISpriteInstance {},
	Quadrado2: class extends self.ISpriteInstance {},
	UHUH: class extends self.ISpriteInstance {},
	TFTT: class extends self.ISpriteInstance {},
	Arvore: class extends self.ISpriteInstance {},
	Maça: class extends self.ISpriteInstance {},
	Fosforo: class extends self.ISpriteInstance {},
	Fosforo2: class extends self.ISpriteInstance {},
	mola: class extends self.ISpriteInstance {}
}