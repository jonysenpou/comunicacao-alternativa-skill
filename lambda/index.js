// This sample demonstrates handling intents from an Alexa skill using the Alexa Skills Kit SDK (v2).
// Please visit https://alexa.design/cookbook for additional examples on implementing slots, dialog management,
// session persistence, api calls, and more.
const Alexa = require('ask-sdk-core');

const aplUtils = require('./aplUtils');

const LaunchRequestHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'LaunchRequest';
    },

    handle(handlerInput) {
        aplUtils.launchScreen(handlerInput);
        return handlerInput.responseBuilder
        .getResponse();
    }
};

const DetailHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'Alexa.Presentation.APL.UserEvent'
            && handlerInput.requestEnvelope.request.source.id === 'imageCategory'
    },

    handle(handlerInput) {
        aplUtils.detailScreen(handlerInput);
        return handlerInput.responseBuilder
        .getResponse();
    }
};

const ImageEventHandler = {
    canHandle(handlerInput){                
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'Alexa.Presentation.APL.UserEvent'
            && handlerInput.requestEnvelope.request.source.id === 'imagePlay';
    },
   
    handle(handlerInput){
        aplUtils.imageClick(handlerInput);
        return handlerInput.responseBuilder
        .getResponse();
    }
}

const BackEventHandler = {
    canHandle(handlerInput){                
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'Alexa.Presentation.APL.UserEvent'
            && handlerInput.requestEnvelope.request.source.id === 'btnBack';
    },
   
    handle(handlerInput){
        aplUtils.backClick(handlerInput);
        return handlerInput.responseBuilder
        .getResponse();
    }
}

const PlayEventHandler = {
    canHandle(handlerInput){                
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'Alexa.Presentation.APL.UserEvent'
            && (handlerInput.requestEnvelope.request.source.id === 'btnPlay');
    },
   

    handle(handlerInput){
        aplUtils.playClick(handlerInput);
        return handlerInput.responseBuilder
        .getResponse();
    }
}

const ClearEventHandler = {
    canHandle(handlerInput){                
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'Alexa.Presentation.APL.UserEvent'
            && (handlerInput.requestEnvelope.request.source.id === 'btnClear');
    },

    handle(handlerInput){
        aplUtils.trashClick(handlerInput);
        return handlerInput.responseBuilder
        .getResponse();
    }
}

const HelpIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.HelpIntent';
    },
    handle(handlerInput) {
        const speakOutput = 'Você pode escolher as imagens e depois eu falo todas para você apertando o botão play! Como posso te ajudar?';

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .reprompt(speakOutput)
            .getResponse();
    }
};

const CancelAndStopIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && (Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.CancelIntent'
                || Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.StopIntent');
    },
    handle(handlerInput) {
        const speakOutput = 'Tchau!';
        return handlerInput.responseBuilder
            .speak(speakOutput)
            .getResponse();
    }
};
const SessionEndedRequestHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'SessionEndedRequest';
    },
    handle(handlerInput) {
        return handlerInput.responseBuilder.getResponse();
    }
};


const IntentReflectorHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest';
    },
    handle(handlerInput) {
          return LaunchRequestHandler.handle(handlerInput)
    }
};

const ErrorHandler = {
    canHandle() {
        return true;
    },
    handle(handlerInput, error) {
        console.log(`~~~~ Error handled: ${error.stack}`);
        const speakOutput = `Desculpe, Eu tive um problema com o que perguntou. Por favor tente novamente.`;

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .getResponse();
    }
};

exports.handler = Alexa.SkillBuilders.custom()
    .addRequestHandlers(
        LaunchRequestHandler,
        DetailHandler,
        BackEventHandler,
        HelpIntentHandler,
        PlayEventHandler,
        ImageEventHandler,
        ClearEventHandler,
        CancelAndStopIntentHandler,
        SessionEndedRequestHandler,
        IntentReflectorHandler
    )
    .addErrorHandlers(
        ErrorHandler,
    )
    .lambda();
