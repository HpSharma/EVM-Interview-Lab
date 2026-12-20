# Day 1 · From a database to a chain

This is a lesson for two 120-minute blocks. The coach presents one step per exchange. You can complete the opening exercise with pen and paper. No software setup or project selection is due today.

## Block A · What a transaction hash tells you

**0–15 minutes.** Imagine a checkout in React. Your Node.js backend returns a job ID immediately, and a worker later writes an order. You can look up the job before the order exists. A transaction hash has a similar use, but it can be computed from signed bytes even before any node sees them. The critical difference is that independent network participants agree on the order and outcome.

**15–35 minutes.** Consider a local example. A user with 12 units of a fictional token asks to send 3 to a friend holding 1. The user also has enough ETH for gas. A wallet signs a transaction to the token contract. An RPC node accepts the submission. A block eventually includes it, the EVM executes the contract, and a receipt reports its status. If the intended transfer succeeded with no fee on the token, balances are 9 and 4. The user also pays an ETH transaction fee. Inclusion can precede finality. For a real application, compare expected contract, parties and amount to the actual outcome.

**First check.** The wallet shows a hash. The receipt lookup returns nothing. What status should the app show, and why?

*Coach stops here.* Wait for the learner. If needed, separate knowing the request identifier from observing the state change. Use the [Ethereum transaction guide](https://ethereum.org/en/developers/docs/transactions/) to verify details.

**35–75 minutes.** Have the learner draw the stages for an independent example with 20 units and a 7-unit transfer. Ask what a reverted receipt changes. Then ask which fee can remain. Ask separately. Record an initial and final state table with a source for every claim.

**75–105 minutes.** Introduce a new fact. The provider is unavailable, and the user wants to click Send again. Have the learner explain the risks and what they would look up before retrying. Close with an unaided 90-second answer for a wallet engineer.

**105–120 minutes.** Check the card's criteria, record what the learner demonstrated and schedule a changed example.

## Block B · From user action to system boundaries

**0–20 minutes.** A browser asks for a product. DNS resolves the name. A TLS connection protects the request in transit. A load balancer picks a healthy API instance. The API checks access and reads the record from a database. With a write, the database might commit even if the connection drops as the server replies.

**20–35 minutes.** At the high level, describe the API, database and network links. At the low level, define the method, data types, transaction and error response. A functional requirement says the customer can retrieve an order. A measurable quality goal might be that 95% of status reads finish in 250 ms or less over a day under an agreed load. That number is an exercise assumption.

**First check.** An API commits an order but loses its response. What can the browser safely conclude?

*Coach stops here.* Acknowledge a correct distinction and teach one missing concept before continuing.

**35–80 minutes.** Sketch the request path for a reservation. Mark two places a timeout could occur. Specify two actions and two measurable targets with units. Explain how you would test one of them. This is a request trace. The full architecture comes later.

**80–105 minutes.** Change one condition. Status reads meet the latency target but show an old state for four minutes. Ask the learner to propose a second metric. Then ask them to zoom into a method signature and name an error the UI must handle.

**105–120 minutes.** Save the trace and score. Separate evidence about a past workplace incident from this fictional exercise. End with tomorrow's next prompt.
