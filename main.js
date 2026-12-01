const config = {
    type: Phaser.AUTO,
    width: 960,
    height: 540,
    parent: "game-container",
    backgroundColor: "#ffffff",
    scene: {
        create: create
    }
};

const game = new Phaser.Game(config);

function create() {
    this.add.text(10, 10, "Secondary Success(ion)", { font: "32px Arial", fill: "#000" });
}
