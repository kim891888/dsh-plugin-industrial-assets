    return {
      inject: ['slots', 'locale'],
      apply,
      __test: {
        seedState, normalizeState, computeAnalytics, analyzeAsset, workOrderCost,
        makeSensors, registerInbound, startInbound, acceptInbound, returnInbound,
        createPart, adjustStock, createWorkOrder, transitionWorkOrder, addPartToWorkOrder,
        collectReadings, changeAssetStatus, dateKey, parseDateInput, formatMoney, stockStatus,
        exportableState,
      },
    };
  },
});
