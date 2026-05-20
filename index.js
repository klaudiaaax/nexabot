const {
  Client,
  GatewayIntentBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  PermissionsBitField,
  EmbedBuilder
} = require("discord.js");

require("dotenv").config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ],
});

client.once("ready", () => {
  console.log(`✅ Zalogowano jako ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  if (message.content === "!panel") {
    const embed = new EmbedBuilder()
      .setTitle("🚚 Nexa Logistics")
      .setDescription("Wybierz odpowiednią opcję poniżej.")
      .setColor("#b30000");

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("zamowienie")
        .setLabel("📦 Złóż zamówienie")
        .setStyle(ButtonStyle.Danger),

      new ButtonBuilder()
        .setCustomId("podanie")
        .setLabel("📝 Złóż podanie do pracy")
        .setStyle(ButtonStyle.Secondary),

      new ButtonBuilder()
        .setCustomId("zarzad")
        .setLabel("👑 Ticket do zarządu")
        .setStyle(ButtonStyle.Secondary)
    );

    await message.channel.send({ embeds: [embed], components: [row] });
  }
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isButton()) return;

  if (interaction.customId === "zamowienie") {
    const channel = await interaction.guild.channels.create({
      name: `zamowienie-${interaction.user.username}`,
      type: ChannelType.GuildText,
      permissionOverwrites: [
        {
          id: interaction.guild.id,
          deny: [PermissionsBitField.Flags.ViewChannel],
        },
        {
          id: interaction.user.id,
          allow: [
            PermissionsBitField.Flags.ViewChannel,
            PermissionsBitField.Flags.SendMessages,
            PermissionsBitField.Flags.ReadMessageHistory,
            PermissionsBitField.Flags.AttachFiles
          ],
        },
        {
          id: client.user.id,
          allow: [
            PermissionsBitField.Flags.ViewChannel,
            PermissionsBitField.Flags.SendMessages,
            PermissionsBitField.Flags.ManageChannels
          ],
        },
      ],
    });

    const embed = new EmbedBuilder()
      .setTitle("📦 Formularz zamówienia")
      .setDescription(
`Wypełnij poniższy formularz:

**Nazwa firmy:**
**Co chcesz zamówić:**
**Ilość:**
**Lokalizacja odbioru:**
**Lokalizacja dostawy:**
**Typ dostawy:** normal / express
**Dodatkowe informacje:**`
      )
      .setColor("#b30000");

    await channel.send({ content: `<@${interaction.user.id}>`, embeds: [embed] });

    await interaction.reply({
      content: `✅ Utworzono ticket zamówienia: ${channel}`,
      ephemeral: true
    });
  }

  if (interaction.customId === "podanie") {
    const channel = await interaction.guild.channels.create({
      name: `podanie-${interaction.user.username}`,
      type: ChannelType.GuildText,
      permissionOverwrites: [
        {
          id: interaction.guild.id,
          deny: [PermissionsBitField.Flags.ViewChannel],
        },
        {
          id: interaction.user.id,
          allow: [
            PermissionsBitField.Flags.ViewChannel,
            PermissionsBitField.Flags.SendMessages,
            PermissionsBitField.Flags.ReadMessageHistory,
            PermissionsBitField.Flags.AttachFiles
          ],
        },
        {
          id: client.user.id,
          allow: [
            PermissionsBitField.Flags.ViewChannel,
            PermissionsBitField.Flags.SendMessages,
            PermissionsBitField.Flags.ManageChannels
          ],
        },
      ],
    });

    const embed = new EmbedBuilder()
      .setTitle("📝 Podanie do pracy — Nexa Logistics")
      .setDescription(
`Wypełnij krótkie CV:

**Imię i nazwisko:**
**Wiek:**
**Numer telefonu:**
**Poprzednie doświadczenie zawodowe:**
**Dlaczego chcesz pracować w Nexa Logistics?**
**Jak oceniasz swoją dyspozycyjność?**
**Czy posiadasz prawo jazdy?**
**Czy potrafisz pracować w zespole?**
**Coś o sobie:**

📎 **Wymagane załączniki:**
- zaświadczenie o niekaralności
- dokument tożsamości
- medycyna pracy

*Wyślij dokumenty jako załączniki w tym tickecie.*`
      )
      .setColor("#b30000");

    await channel.send({ content: `<@${interaction.user.id}>`, embeds: [embed] });

    await interaction.reply({
      content: `✅ Utworzono ticket z podaniem: ${channel}`,
      ephemeral: true
    });
  }

  if (interaction.customId === "zarzad") {
    const channel = await interaction.guild.channels.create({
      name: `zarzad-${interaction.user.username}`,
      type: ChannelType.GuildText,
      permissionOverwrites: [
        {
          id: interaction.guild.id,
          deny: [PermissionsBitField.Flags.ViewChannel],
        },
        {
          id: interaction.user.id,
          allow: [
            PermissionsBitField.Flags.ViewChannel,
            PermissionsBitField.Flags.SendMessages,
            PermissionsBitField.Flags.ReadMessageHistory,
            PermissionsBitField.Flags.AttachFiles
          ],
        },
        {
          id: client.user.id,
          allow: [
            PermissionsBitField.Flags.ViewChannel,
            PermissionsBitField.Flags.SendMessages,
            PermissionsBitField.Flags.ManageChannels
          ],
        },
      ],
    });

    const embed = new EmbedBuilder()
      .setTitle("👑 Kontakt z zarządem")
      .setDescription(
`Opisz swoją sprawę:

**Temat:**
**Opis sprawy:**
**Czy sprawa jest pilna?**
**Dodatkowe informacje:**`
      )
      .setColor("#b30000");

    await channel.send({ content: `<@${interaction.user.id}>`, embeds: [embed] });

    await interaction.reply({
      content: `✅ Utworzono ticket do zarządu: ${channel}`,
      ephemeral: true
    });
  }
});

client.login(process.env.TOKEN);