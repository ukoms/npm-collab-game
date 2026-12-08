const getDefaultGameObj = (): GameData => {
    return {
        exit: false
    }
}

function main() {
    const gameObj: GameData = { exit: false };

    while (!gameObj.exit) {
        // input(gameObj)
        // update(gameObj)
        // display(gameObj)
        gameObj.exit = true;
    }
}
main()