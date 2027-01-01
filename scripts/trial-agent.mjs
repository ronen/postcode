/** Instrument each hosted exchange in place. Review paging binds its
 * preparation and cleanup to the original conversation object. */
export function trialAgent(hosted, wrapExchange) {
  return {
    identity: hosted.identity,
    open() {
      const conversation = hosted.open();
      conversation.exchange = wrapExchange(conversation.exchange.bind(conversation));
      return conversation;
    },
  };
}
