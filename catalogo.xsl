<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <!-- Parámetro enviado desde JavaScript para filtrar -->
  <xsl:param name="categoria" select="'todas'"/>

  <xsl:template match="/catalogo">
    <xsl:variable name="lista" select="servicio[$categoria = 'todas' or @categoria = $categoria]"/>
    <p class="status"><xsl:value-of select="count($lista)"/> servicios encontrados</p>
    <div class="catalog-grid">
      <xsl:apply-templates select="$lista">
        <xsl:sort select="precio" data-type="number" order="ascending"/>
      </xsl:apply-templates>
    </div>
  </xsl:template>

  <xsl:template match="servicio">
    <article class="service" id="{@id}" data-cat="{@categoria}">
      <xsl:if test="@destacado = 'si'">
        <xsl:attribute name="class">service is-featured</xsl:attribute>
      </xsl:if>
      <p class="service-cat">
        <xsl:choose>
          <xsl:when test="@categoria = 'desarrollo'">Desarrollo</xsl:when>
          <xsl:when test="@categoria = 'infraestructura'">Infraestructura</xsl:when>
          <xsl:otherwise>Consultoría</xsl:otherwise>
        </xsl:choose>
      </p>
      <h3><xsl:value-of select="nombre"/></h3>
      <p><xsl:value-of select="descripcion"/></p>
      <ul class="tags" aria-label="Tecnologías">
        <xsl:for-each select="tecnologias/tecnologia">
          <li><xsl:value-of select="."/></li>
        </xsl:for-each>
      </ul>
      <dl class="service-meta">
        <dt>Desde</dt>
        <dd>RD$ <xsl:value-of select="format-number(precio, '#,##0')"/></dd>
        <dt>Duración</dt>
        <dd><xsl:value-of select="duracion"/></dd>
      </dl>
      <xsl:if test="@destacado = 'si'"><p class="badge">Más solicitado</p></xsl:if>
    </article>
  </xsl:template>
</xsl:stylesheet>
