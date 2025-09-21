// Copyright 2019-2020 Amazon.com, Inc. or its affiliates. All Rights Reserved.
// Licensed under the Amazon Software License
// http://aws.amazon.com/asl/

/**
 * This file defines the different utililies to manage APL displays.
 */

// ASK SDK
const Alexa = require('ask-sdk-core');

const SCREENMSG = 'Use essa skill apenas com dispositivos com telas Echo Show! A skill também não foi feita para o modelo Hub Round Small.'
const SPEAK_BUTTON_TOKEN = 'speaktoken';
var SPEAK_TEXT = '';

/**
 * Checks whether APL is supported by the User's device
 */
function supportsAPL(handlerInput) {
    const supportedInterfaces = Alexa.getSupportedInterfaces(handlerInput.requestEnvelope);
    const aplInterface = supportedInterfaces['Alexa.Presentation.APL'];
    
    const viewportProfile = Alexa.getViewportProfile(handlerInput.requestEnvelope);
    
    
    return aplInterface !== null && aplInterface !== undefined && viewportProfile !== "HUB-ROUND-SMALL";
}

function setText(handlerInput) {
    handlerInput.responseBuilder
                .addDirective({
                    type: 'Alexa.Presentation.APL.ExecuteCommands',
                    token: SPEAK_BUTTON_TOKEN,
                    commands: [
                        {
                            type: 'SetValue',
                            componentId : 'txtSpeak',
                            property: 'text',
                            value: SPEAK_TEXT
                        }
                    ]
                }) 
}

function launchScreen(handlerInput, backHome) {

    if (supportsAPL(handlerInput)) {

        const mainDocument = require('./custom/home.json');
        const dataSources = require('./custom/datasource.json');

        const speakOutput = 'Bem vindo ao comunicação alternativa! Escolha as imagens para se expressar.';

        handlerInput.responseBuilder.addDirective({
            type: 'Alexa.Presentation.APL.RenderDocument',
            document: mainDocument,
            datasources: dataSources,
            token: SPEAK_BUTTON_TOKEN
        });

        if(backHome) {
            setText(handlerInput)
        } else {
            handlerInput.responseBuilder.speak(speakOutput)
            handlerInput.responseBuilder.withSimpleCard('comunicação alternativa', speakOutput)
        }
        
    } else {
        handlerInput.responseBuilder.speak(SCREENMSG)
    }
}

function detailScreen(handlerInput) {

    if (supportsAPL(handlerInput)) {

        const args = handlerInput.requestEnvelope.request.arguments;
        const category = args[0]

        const mainDocument = require('./custom/detail.json');
        const dataSources = require('./custom/datasource_' + category + '.json');
        
        handlerInput.responseBuilder.addDirective({
            type: 'Alexa.Presentation.APL.RenderDocument',
            document: mainDocument,
            datasources: dataSources,
            token: SPEAK_BUTTON_TOKEN
        });

        setText(handlerInput)

    } else {
        handlerInput.responseBuilder.speak(SCREENMSG)
    }
}

function imageClick(handlerInput) {

    if (supportsAPL(handlerInput)) {

        const args = handlerInput.requestEnvelope.request.arguments;
        const speakOutput = args[0]

        if(SPEAK_TEXT === "") {
            SPEAK_TEXT = SPEAK_TEXT + speakOutput;
        } else {
            SPEAK_TEXT = SPEAK_TEXT + " , " + speakOutput;
        }

        setText(handlerInput)
        handlerInput.responseBuilder.speak(speakOutput)
            
    } else {
        handlerInput.responseBuilder.speak(SCREENMSG)
    }
}

function backClick(handlerInput) {

    if (supportsAPL(handlerInput)) {
        launchScreen(handlerInput, true)           
    } else {
        handlerInput.responseBuilder.speak(SCREENMSG)
    }
}

function playClick(handlerInput) {

    if (supportsAPL(handlerInput)) {
        handlerInput.responseBuilder.speak(SPEAK_TEXT + ".")
    } else {
        handlerInput.responseBuilder.speak(SCREENMSG)
    }
}

function trashClick(handlerInput) {

    if (supportsAPL(handlerInput)) {

        SPEAK_TEXT = "";
        
        handlerInput.responseBuilder
                .addDirective({
                    type: 'Alexa.Presentation.APL.ExecuteCommands',
                    token: SPEAK_BUTTON_TOKEN,
                    commands: [
                        {
                            type: 'SetValue',
                            componentId : 'txtSpeak',
                            property: 'text',
                            value: ''
                        }
                    ]
                })

        handlerInput.responseBuilder
            .speak("Você reiniciou a fala, escolha novas imagens!")
              
    } else {
        handlerInput.responseBuilder.speak(SCREENMSG)
    }
}

module.exports = {
    launchScreen,
    detailScreen,
    imageClick,
    backClick,
    playClick,
    trashClick
} 