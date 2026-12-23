function q_deseada = cinematicaInversa(locDeseada)
% Cangrejo (P R R R)
d1 = 350; d2 = 250; d3 = 200;
R = locDeseada(1:3,1:3);
p = locDeseada(1:3,4);

q1 = p(3);                        % la prismatica es lo unico que mueve la Z

brazo = -R(:,2);                  % el ultimo tramo va al reves que la flecha verde
b = atan2d(brazo(2), brazo(1));   % b = q2 + q3

codo = p - d3*brazo;              % retrocedo el ultimo tramo
q2 = atan2d(codo(2) - d1, codo(1));
q3 = mod(b - q2 + 180, 360) - 180;

q4 = atan2d(R(3,1), R(3,3));      % ultimo giro

q_deseada = [q1 q2 q3 q4 0 0];
end
