  define("CashFlowConstantsJS", [], function () {
      const cashFlowHTMLBasics = {
          monthCardBasic: `<div id="monthName-column" class="month-header-cell-class">` +
              `<div id="monthName-header" class="month-label-container-class">` +
                  `<label id="monthName-label" class="month-label-class" data-item-marker="title">` +
                  `monthName currentYear` +
                  `</label>` +
              `</div>` +
                  `<div id="monthName-content" class="column-content-class">` +
                  `<div id="plan-premium" class="value-column-class">` +
                      `<label id="plan-premium-label" class="column-name-label-class" data-item-marker="title">` +
                      `Plan Premium` +
                      `</label>` +
                  `</div>` +
                  `<div id="fact-premium" class="value-column-class">` +
                      `<label id="fact-premium-label" class="column-name-label-class" data-item-marker="title">` +
                      `Fact Premium` +
                      `</label>` +
                  `</div>` +
                  `<div id="plan-comission" class="value-column-class">` +
                      `<label id="plan-comission-label" class="column-name-label-class" data-item-marker="title">` +
                      `Plan Comission` +
                      `</label>` +
                  `</div>` +
                  `<div id="fact-comission" class="value-column-class">` +
                      `<label id="fact-comission-label" class="column-name-label-class" data-item-marker="title">` +
                      `Fact Comission` +
                      `</label>` +
                  `</div>` +
              `</div>` +
              `</div>`,
          totalCardBasic: `<div id="total-column" class="month-header-cell-class">` +
              `<div id="total-header" class="month-label-container-class">` +
                  `<label id="total-label" class="month-label-class" data-item-marker="title">` +
                  `Total` +
                  `</label>` +
              `</div>` +
              `<div id="total-content" class="column-content-class">` +
                  `<div id="plan-premium" class="value-column-class">` +
                      `<label id="plan-premium-label" class="column-name-label-class" data-item-marker="title">` +
                      `Plan Premium` +
                      `</label>` +
                  `</div>` +
                      `<div id="fact-premium" class="value-column-class">` +
                      `<label id="fact-premium-label" class="column-name-label-class" data-item-marker="title">` +
                      `Fact Premium` +
                      `</label>` +
                  `</div>` +
                  `<div id="plan-comission" class="value-column-class">` +
                      `<label id="plan-comission-label" class="column-name-label-class" data-item-marker="title">` +
                      `Plan Comission` +
                      `</label>` +
                      `</div>` +
                  `<div id="fact-comission" class="value-last-column-class">` +
                      `<label id="fact-comission-label" class="column-name-label-class" data-item-marker="title">` +
                      `Fact Comission` +
                      `</label>` +
                  `</div>` +
              `</div>` +
              `</div>`,
          totalMonthCardBasic: `<div id="monthName-totalColumn" class="total-month-column-class">` +
                `<div id="plan-premium" class="value-column-class">` +
                `<label id="monthId-total-plan-premium-label" class="column-total-value-label-class" data-item-marker="title"/>` +
                `</div>` +
                `<div id="fact-premium" class="value-column-class">` +
                `<label id="monthId-total-fact-premium-label" class="column-total-value-label-class" data-item-marker="title"/>` +
                `</div>` +
                `<div id="plan-comission" class="value-column-class">` +
                `<label id="monthId-total-plan-comission-label" class="column-total-value-label-class" data-item-marker="title"/>` +
                `</div>` +
                `<div id="fact-comission" class="value-column-class">` +
                `<label id="monthId-total-fact-comission-label" class="column-total-value-label-class" data-item-marker="title"/>` +
                `</div>` +
            `</div>`,
          monthValuesBasic: `<div id="monthId-valuesContainer" class="month-values-container-class">` +
              `</div>`,
          totalValuesBasic: `<div id="total-valuesContainer" class="month-values-container-class">` +
              `</div>`,
          monthTotalValuesBasic: `<div id="monthId-totalValuesContainer" class="month-values-container-class">` +
              `</div>`,
          contractDisplayRow: `<div id="contractId-displayContract" class="contract-display-class contract-even-line">` +
                `<label id="contractId-contract-label" class="contract-display-label-class">` +
                `<a href="contractLink" class="contract-link-class" target="_blank">contractName</a>` +
                `</label>` +
              `</div>`,
          clientDisplayRow: `<div id="clientId-displayContract" class="client-display-class contract-even-line">` +
              `<label id="clientId-client-label" class="client-display-label-class">` +
              `<a href="clientLink" class="client-link-class" target="_blank">clientName</a>` +
              `</label>` +
              `</div>`,
          contractValuesRow: `<div id="contractId-displayContractValues" class="contract-display-values-class contract-even-line">` +
              `<div id="planPremiumColumnId-cell" class="contract-value-cell-class">` +
                  `<input id="contractPlanPremiumCashFlowId-input" class="contract-input-class" type="number" value="planPremiumInputValue"/>` +
              `</div>` +
              `<div id="factPremiumColumnId-cell" class="contract-value-cell-class">` +
                  `<input id="contractFactPremiumCashFlowId-input" class="contract-input-class" type="number" value="factPremiumInputValue"/>` +
              `</div>` +
              `<div id="planComissionColumnId-cell" class="contract-value-cell-class">` +
                  `<input id="contractPlanComissionCashFlowId-input" class="contract-input-class" type="number" value="planComissionInputValue"/>` +
              `</div>` +
              `<div id="factComissionColumnId-cell" class="contract-value-cell-class">` +
                  `<input id="contractFactComissionCashFlowId-input" class="contract-input-class" type="number" value="factComissionInputValue"/>` +
              `</div>` +
              `</div>`,
          totalValuesRow: `<div id="contractId-totalContractValues" class="contract-display-values-class contract-even-line">` +
              `<div id="planPremium-total-cell" class="contract-value-cell-class">` +
                  `<label id="contractId-totalPlanPremium-label" class="contract-input-class">` +
                  `totalPlanPremiumValue` +
                  `</label>` +
              `</div>` +
              `<div id="factPremium-total-cell" class="contract-value-cell-class">` +
                  `<label id="contractId-totalFactPremium-label" class="contract-input-class"/>` +
                  `totalFactPremiumValue` +
                  `</label>` +
              `</div>` +
              `<div id="planComission-total-cell" class="contract-value-cell-class">` +
                  `<label id="contractId-totalPlanComission-label" class="contract-input-class"/>` +
                  `totalPlanComissionValue` +
                  `</label>` +
              `</div>` +
              `<div id="factComission-total-cell" class="contract-value-cell-class">` +
                  `<label id="contractId-totalFactComission-label" class="contract-input-class"/>` +
                  `totalFactComissionValue` +
                  `</label>` +
              `</div>` +
              `</div>`
      };

      const cashFlowColumnIds = {
          planPremium: "26a2ad83-5910-44c7-9676-7fc87e63de16",
          factPremium: "aa7938ca-021b-4ac6-b65c-dca5d9104283",
          planComission: "9c105a49-7f9d-4cee-a30b-613a95100cf0",
          factComission: "6e7c9585-2925-4fe1-9947-4021dcb8b2f4"
      };

      const cashFlowHTMLBasicsVariables = {
          serviceBoxConfigVariables: [
              "monthName",
              "currentYear",
              "monthId"
          ],
          contractDisplayRowVariables: [
              "contractId",
              "contractName",
              "planPremiumColumnId",
              "factPremiumColumnId",
              "planComissionColumnId",
              "factComissionColumnId",
              "planPremiumInputValue",
              "factPremiumInputValue",
              "planComissionInputValue",
              "factComissionInputValue"
          ],
      };
	
	return {
        CashFlowHTMLBasics: cashFlowHTMLBasics,
        CashFlowHTMLBasicsVariables: cashFlowHTMLBasicsVariables,
        CashFlowColumnIds: cashFlowColumnIds
    };
  });
