let pencacah = 0
led.setBrightness(200)
basic.forever(function () {
    if (pencacah <= 20) {
        basic.showNumber(pencacah)
        pencacah += 1
        basic.pause(100)
    } else {
        pencacah = 1
    }
})
