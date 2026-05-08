client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  try {
    await interaction.deferReply();

    if (interaction.commandName === "ping") {
      await interaction.editReply("🏓 Pong!");
    }

  } catch (err) {
    console.error(err);
  }
});
