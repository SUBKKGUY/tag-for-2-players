function checkIfWon () {
    if (sprites2.length == 1) {
        if (sprites2[0] == mp.getPlayerSprite(mp.PlayerNumber.One)) {
            game.splash("Player 1 Wins!")
        } else {
            game.splash("Player 2 Wins!")
        }
        game.reset()
    }
}
function youreIt () {
    it.sayText("It", 2000, false)
    it.setPosition(randint(5, 155), randint(15, 115))
    it.setKind(SpriteKind.Enemy)
    info.startCountdown(10)
}
info.onCountdownEnd(function () {
    it.setKind(SpriteKind.Player)
    reduceLife(it)
    it = sprites2._pickRandom()
    youreIt()
})
function reduceLife (sprite: Sprite) {
    if (sprite == mp.getPlayerSprite(mp.PlayerNumber.One)) {
        mp.changePlayerStateBy(mp.PlayerNumber.One, MultiplayerState.Lives, -1)
    } else {
        mp.changePlayerStateBy(mp.PlayerNumber.Two, MultiplayerState.Lives, -1)
    }
}
mp.onLifeZero(function (player2) {
    mp.getPlayerSprite(player2).destroy(effects.fire, 500)
    sprites2.removeAt(sprites2.indexOf(mp.getPlayerSprite(player2)))
    if (it == mp.getPlayerSprite(player2)) {
        it.sayText("", 2000, false)
        it = sprites2._pickRandom()
        youreIt()
    }
    checkIfWon()
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.stopCountdown()
    it.sayText("", 2000, false)
    reduceLife(sprite)
    it = sprite
    otherSprite.setKind(SpriteKind.Player)
    youreIt()
})
let it: Sprite = null
let sprites2: Sprite[] = []
game.showLongText("Once Player 2 has joined, hit A to continue.", DialogLayout.Center)
game.showLongText("When you're it, tag your opponent and they will lose a life. Be careful, if time runs out you'll lose a life instead!", DialogLayout.Center)
sprites2 = [sprites.create(img`
    2 2 2 2 2 2 2 2 
    2 2 2 1 1 2 2 2 
    2 2 2 2 1 2 2 2 
    2 2 2 2 1 2 2 2 
    2 2 2 2 1 2 2 2 
    2 2 2 2 1 2 2 2 
    2 2 1 1 1 1 1 2 
    2 2 2 2 2 2 2 2 
    `, SpriteKind.Player), sprites.create(img`
    8 8 8 8 8 8 8 8 
    8 8 1 1 1 1 8 8 
    8 8 1 8 8 1 8 8 
    8 8 8 8 8 1 8 8 
    8 8 8 8 1 8 8 8 
    8 8 8 1 8 8 8 8 
    8 8 1 1 1 1 1 8 
    8 8 8 8 8 8 8 8 
    `, SpriteKind.Player)]
let activePlayers = [mp.PlayerNumber.One, mp.PlayerNumber.Two]
for (let value of activePlayers) {
    mp.setPlayerSprite(value, sprites2[mp.playerToIndex(value)])
    mp.moveWithButtons(value, mp.getPlayerSprite(value))
    mp.getPlayerSprite(value).setStayInScreen(true)
    mp.setPlayerState(value, MultiplayerState.Lives, 3)
}
mp.getPlayerSprite(mp.PlayerNumber.One).setPosition(5, 15)
mp.getPlayerSprite(mp.PlayerNumber.Two).setPosition(155, 15)
it = sprites2._pickRandom()
youreIt()
